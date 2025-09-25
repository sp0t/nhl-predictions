/* Amplify Params - DO NOT EDIT
  API_NHLPREDICTIONS_GRAPHQLAPIENDPOINTOUTPUT
  API_NHLPREDICTIONS_GRAPHQLAPIIDOUTPUT
  API_NHLPREDICTIONS_GRAPHQLAPIKEYOUTPUT
  ENV
  REGION
Amplify Params - DO NOT EDIT */

const nhlApi = require('./datasources/external/nhlApi')
const naturalstattrickService = require('./datasources/external/naturalstattrickService')
const databaseApi = require('./datasources/databaseApi')

const AWS = require('aws-sdk')

const finishedGameStates = ['OFF', 'FINAL']

/**
 * @type {import('@types/aws-lambda').APIGatewayProxyHandler}
 */
exports.handler = async (event) => {
  console.log(`EVENT: ${JSON.stringify(event)}`)
  let gamesUpdated = []

  await Promise.all(event.Records.map(async (record) => {
    const { eventName } = record
    const newImage = AWS.DynamoDB.Converter.unmarshall(record.dynamodb.NewImage)
    const oldImage = AWS.DynamoDB.Converter.unmarshall(record.dynamodb.OldImage)

    const { id: databaseID, state: gameState } = newImage

    const gameChangedToCompleted = !finishedGameStates.includes(oldImage.state) && finishedGameStates.includes(newImage.state)

    if (eventName !== 'INSERT' && !gameChangedToCompleted) {
      return
    }

    let databaseGame = await databaseApi.game.get(databaseID)

    if (!databaseGame) {
      console.warn(`Database record doesn't seem to exist, skipping.`)
      return
    }

    if (['FUT', 'LIVE'].includes(gameState)) {
      console.log(`Game state ${gameState}, no stats to get. Setting importState to completed.`)
      await databaseApi.game.updateImportState(databaseGame.id, 'COMPLETED')
      return
    }

    try {
      const gameHasBothTeams = (game) => game.teams.items.length === 2
      if (!gameHasBothTeams(databaseGame)) {
        let retries = 10
        await new Promise(resolve => {
          let interval = setInterval(async () => {
            databaseGame = await databaseApi.game.get(databaseID)

            if (gameHasBothTeams(databaseGame)) {
              console.log('Success', databaseGame.teams.items)
              clearInterval(interval)
              resolve()
            }

            if (retries-- === 0) {
              console.error('Failed to find both teams for game', { databaseID, databaseGame })
              throw new Error(`Couldn't find both teams for game ${databaseID}`)
            }
          }, 1_000)
        })
      }
    } catch (error) {
      console.error('Failed to ensure game has both teams, setting import state to failed', error)
      await databaseApi.game.updateImportState(databaseGame.id, 'FAILED')
      return
    }

    let {
      nhlID: gameNhlId,
      teams: {
        items: databaseTeams,
      },
      awayTeamID,
      homeTeamID,
      players: {
        items: playerGames,
      },
      season: {
        nhlID: seasonNhlId,
      },
      importState,
    } = databaseGame

    if (eventName === 'INSERT' && ['COMPLETED', 'FAULTY_PLAYER_GAMES', 'FAULTY_STATS_SOURCE'].includes(importState)) {
      console.log('Game already imported, skipping.')
      return
    }

    if (playerGames.length) {
      await databaseApi.game.updateImportState(databaseGame.id, 'RETRYING')
      console.log(`Cleaning up ${playerGames.length} playerGames`)
      const playerGameIds = playerGames.map(({ id }) => id)
      try {
        await Promise.all(playerGameIds.map(async (playerGameId) => await databaseApi.playerGame.remove(playerGameId)))
      } catch (error) {
        console.error('Error while cleaning up' + playerGameIds)
        throw error
      }
    } else {
      await databaseApi.game.updateImportState(databaseGame.id, 'STARTED')
    }

    const resultGame = {
      id: databaseGame.id,
      playerGames: []
    }
    try {
      databaseTeams = databaseTeams.map(({ team }) => team)

      const homeTeam = databaseTeams.find(({ id }) => id === homeTeamID)
      const awayTeam = databaseTeams.find(({ id }) => id === awayTeamID)

      if (!homeTeam || !awayTeam) {
        console.error('Failed to find home or away team', { databaseTeams, homeTeam, awayTeam, homeTeamID, awayTeamID })
        throw 'Failed to find home or away team'
      }

      let gameData
      try {
        gameData = await Promise.all([
          nhlApi.getBoxScore(gameNhlId),
          naturalstattrickService.scrape(gameNhlId, seasonNhlId, awayTeam.abbrev, homeTeam.abbrev)
        ])
      } catch (error) {
        if (error === 'Game is missing stats') {
          console.warn(`${error}, setting import state to FAULTY_STATS_SOURCE`, { nhlId: gameNhlId, databaseId: databaseID })
          await databaseApi.game.updateImportState(databaseGame.id, 'FAULTY_STATS_SOURCE')
          return
        }

        if (error.code === 'ECONNRESET' || error.code === 'ECONNREFUSED') {
          console.error('IP was blocked while scraping')
        }
        throw error
      }

      const [apiBoxScore, scrapedNstData] = gameData
      
      const allBoxScores = Object.entries(apiBoxScore.playerByGameStats)
        .flatMap(([_teamSide, teamSideSquads]) =>
          Object.entries(teamSideSquads)
            .flatMap(([_squadName, playerStats]) => playerStats)
        )

      const checkIfDuplicatesExist = (arr) => new Set(arr).size !== arr.length
      const boxScorePlayerNames = allBoxScores.map(({ name: { default: playerName } }) => playerName)
      const anyPlayersShareNames = checkIfDuplicatesExist(boxScorePlayerNames)

      if (anyPlayersShareNames) {
        console.warn(`There are multiple players with the same name in the NHL API result, setting import state to MULTIPLE_PLAYERS_WITH_SAME_NAME`, { nhlId: gameNhlId, databaseId: databaseID })
        await databaseApi.game.updateImportState(databaseGame.id, 'MULTIPLE_PLAYERS_WITH_SAME_NAME')
        return
      }

      const allScrapedPlayerStats = Object.entries(scrapedNstData)
        .flatMap(([teamSide, teamSideSquads]) =>
          Object.entries(teamSideSquads)
            .flatMap(([_squadName, playerStats]) => playerStats.map(playerStat => ({ ...playerStat, teamSide }))
            )
        )

      await Promise.all(allScrapedPlayerStats.map(async (scrapedPlayerStats) => {
        const findBoxScore = (scrapedPlayerStats) => {
          const nameParts = scrapedPlayerStats.name.split(' ')
          const firstName = nameParts.shift().trim()
          const lastName = nameParts.join(' ').trim()
          const alternativeLastName = [...nameParts].pop()

          const toComparableName = (name) => name.toLowerCase()
            .replaceAll('å', 'a')
            .replaceAll('ä', 'a')
            .replaceAll('ö', 'o')
            .replaceAll('ü', 'u')
            .replaceAll('é', 'e')
            .replaceAll('è', 'e')
            .replaceAll('janmark-nylen', 'janmark')
            .replaceAll('iakovlev', 'yakovlev')
            .replaceAll('vorobyov', 'vorobyev')
            .replaceAll('\x1A', 'c')

          const buildCombinedName = (name1, name2) => toComparableName(`${name1[0]}. ${name2}`)

          const comparableName = buildCombinedName(firstName, lastName)
          let alternativeComparableName = buildCombinedName(firstName, alternativeLastName)

          if (comparableName === 'r. nardella') {
            alternativeComparableName = 'b. nardella'
          } else if (comparableName === 'y. zamula') {
            alternativeComparableName = 'e. zamula'
          }

          const possibleComparableNames = [comparableName, alternativeComparableName]

          // TODO: If 2 players have the same comparable name, return error

          const boxScore = allBoxScores.find(boxScore => {
            const playerName = boxScore.name.default
            const boxScorePlayerComparableName = toComparableName(playerName)
            return possibleComparableNames.includes(boxScorePlayerComparableName)
          })

          if (!boxScore) {
            console.warn(`Couldn't find NHL API Box Score for player`, {
              lookingFor: possibleComparableNames,
              options: allBoxScores.map(boxScorePlayer => toComparableName(boxScorePlayer.name.default)),
            })
          }
          return boxScore
        }
        const boxScore = findBoxScore(scrapedPlayerStats)

        if (!boxScore) {
          console.warn(`Skipping stats for player`, scrapedPlayerStats)
          return
        }

        const isAwayTeam = scrapedPlayerStats.teamSide === 'awayTeam'
        const databaseTeamId = isAwayTeam ? awayTeamID : homeTeamID

        let databasePlayer = await databaseApi.player.findByNhlID(boxScore.playerId)
        if (!databasePlayer) {
          const apiPlayer = await nhlApi.getPlayer(boxScore.playerId)
          databasePlayer = await databaseApi.player.insert(apiPlayer, databaseTeamId)
        }

        const combinedStats = {
          position: boxScore.position,
          goals: boxScore.goals,
          assists: boxScore.assists,
          points: boxScore.points,
          plusMinus: boxScore.plusMinus,
          penaltyMinutes: boxScore.pim,
          timeOnIce: boxScore.toi,
          savePercentage: scrapedPlayerStats.savePercentage,
          goalsAgainst: scrapedPlayerStats.goalsAgainst,
          corsiFor: scrapedPlayerStats.corsiFor,
          corsiAgainst: scrapedPlayerStats.corsiAgainst,
          fenwickForPercent: scrapedPlayerStats.fenwickForPercent,
          fenwickForPercentRelative: scrapedPlayerStats.fenwickForPercentRelative,
        }

        const teamSide = isAwayTeam ? 'AWAY' : 'HOME'
        databasePlayerGame = await databaseApi.playerGame.insert(databasePlayer.id, databaseGame.id, teamSide, combinedStats)
        resultGame.playerGames = [...resultGame.playerGames, databasePlayerGame.id]
      }))
      gamesUpdated = [...gamesUpdated, resultGame]
      await databaseApi.game.updateImportState(databaseGame.id, 'COMPLETED')
    } catch (error) {
      console.error(`Something went wrong while importing game ID ${databaseGame.id}`, error)
      await databaseApi.game.updateImportState(databaseGame.id, 'FAILED')
    }
  }))
  if (gamesUpdated.length) {
    console.log('Updated', { gamesUpdated })
    return JSON.stringify({ gamesUpdated })
  }
  return
}
