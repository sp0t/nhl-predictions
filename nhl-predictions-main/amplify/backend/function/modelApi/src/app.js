/* Amplify Params - DO NOT EDIT
  API_NHLPREDICTIONS_GRAPHQLAPIENDPOINTOUTPUT
  API_NHLPREDICTIONS_GRAPHQLAPIIDOUTPUT
  API_NHLPREDICTIONS_GRAPHQLAPIKEYOUTPUT
  ENV
  REGION
  STORAGE_MODELSTORAGE_BUCKETNAME
Amplify Params - DO NOT EDIT */

const express = require('express')
const bodyParser = require('body-parser')
const awsServerlessExpressMiddleware = require('aws-serverless-express/middleware')
const nhlApi = require('./nhlApi')

// declare a new express app
const app = express()
app.use(bodyParser.json())
app.use(awsServerlessExpressMiddleware.eventContext())

// Enable CORS for all methods
app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*")
  res.header("Access-Control-Allow-Headers", "*")
  next()
})

const AWS = require('aws-sdk')

AWS.config.update({ region: process.env.REGION })
const s3 = new AWS.S3()
const BUCKET_NAME = process.env.STORAGE_MODELSTORAGE_BUCKETNAME

const uploadModelFile = async (gameNhlId, seasonNhlId, content) => {
  const key = `games/${seasonNhlId}/${gameNhlId}.json`
  const params = {
    Bucket: BUCKET_NAME,
    Key: key,
    Body: content,
  }

  try {
    const data = await s3.upload(params).promise()
    console.log("Successfully uploaded data to " + BUCKET_NAME + "/" + key)
    return data
  } catch (err) {
    console.log("Error", err)
    throw err
  }
}

const modelFileExists = async (gameNhlId, seasonNhlId) => {
  const params = {
    Bucket: BUCKET_NAME,
    Key: `games/${seasonNhlId}/${gameNhlId}.json`,
  }

  try {
    await s3.headObject(params).promise()
    return true
  } catch (err) {
    if (err.code === 'NotFound') {
      return false
    }
    // Re-throw the error if it's not a NotFound error
    throw err
  }
}

const downloadModelFile = async (gameNhlId, seasonNhlId) => {
  const key = `games/${seasonNhlId}/${gameNhlId}.json`
  const params = {
    Bucket: BUCKET_NAME,
    Key: key,
  }

  try {
    const data = await s3.getObject(params).promise()
    console.log("Successfully downloaded model file from " + BUCKET_NAME + "/" + key)
    return JSON.parse(data.Body.toString())
  } catch (err) {
    console.log("Error", err)
    throw err
  }
}

const GRAPHQL_ENDPOINT = process.env.API_NHLPREDICTIONS_GRAPHQLAPIENDPOINTOUTPUT
const GRAPHQL_API_KEY = process.env.API_NHLPREDICTIONS_GRAPHQLAPIKEYOUTPUT

const GET_MODEL_DATA_FOR_GAME = /* GraphQL */ `
query GET_MODEL_DATA_FOR_GAME($id: ID!) {
  getGame(id: $id) {
    nhlID
    awayTeamID
    homeTeamID
    state
    startTime
    awayScore
    homeScore
    season {
      id
      nhlID
    }
    teams {
      items {
        team {
          id
          abbrev
        }
      }
    }
    players {
      items {
        playerID
        teamSide
        stats {
          position
          goals
          assists
          points
          plusMinus
          penaltyMinutes
          timeOnIce
          corsiFor
          corsiAgainst
          fenwickForPercent
          fenwickForPercentRelative
          savePercentage
          goalsAgainst
        }
      }
    }
  }
}
`

const GET_PLAYER_HISTORICAL_STATS = /* GraphQL */ `
query GET_PLAYER_HISTORICAL_STATS($playerId: ID!, $nextToken: String) {
  playerGamesByPlayerIDAndGameID(playerID: $playerId, nextToken: $nextToken, limit: 300) {
    nextToken
    items {
      id
      game {
        id
        nhlID
        season {
          id
          nhlID
        }
      }
      stats {
        position
        goals
        assists
        points
        plusMinus
        penaltyMinutes
        timeOnIce
        corsiFor
        corsiAgainst
        fenwickForPercent
        fenwickForPercentRelative
        savePercentage
        goalsAgainst
      }
    }
  }
}
`

const GET_PLAYER_ID = /* GraphQL */ `
query GET_PLAYER_ID($nhlID: Int!) {
  playersByNhlID(nhlID: $nhlID) {
    items {
      id
    }
  }
}
`

const combineWeightedStats = (...stats) => stats
  .reduce((accumulator, statSet) => {
    Object.entries(statSet)
      .map(([statName, statValue]) => {
        if (typeof statValue === 'number') {
          accumulator[statName] += statValue
        } else {
          accumulator[statName] = statValue
        }
      })
    return accumulator
  })

const getSeasonFinishYear = (seasonNhlId) => seasonNhlId % 10_000
const camelToSnakeCase = str => str.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`)
const renameObjectKey = (object, oldKey, newKey) => delete Object.assign(object, { [newKey]: object[oldKey] })[oldKey]
const timeOnIceStringToDecimal = (string) => {
  if (typeof string !== 'string') {
    console.error('timeOnice is not a string', string)
    throw 'timeOnIce is not a string'
  }

  const [minutes, seconds] = string.split(':')
  const timeOnIce = (Number(minutes) * 60) + Number(seconds)
  return timeOnIce / 3600
}

const getWeightedAverages = (gameItems, mainGameSeasonNhlId) => {
  const mainGameSeasonYear = getSeasonFinishYear(mainGameSeasonNhlId)

  const statsPerAge = gameItems
    .reduce(
      (
        accumulator,
        gameItem,
      ) => {
        if (!gameItem.game?.season) {
          console.error(`gameItem doesn't have a game or season`, {
            gameItem,
            game: gameItem.game,
            season: gameItem.game?.season,
          })
          return accumulator
        }

        const {
          game: {
            season: {
              nhlID: gameSeasonNhlId,
            }
          },
          stats,
        } = gameItem

        const amountSeasonsAgo = mainGameSeasonYear - getSeasonFinishYear(gameSeasonNhlId)

        if (!accumulator[amountSeasonsAgo]) {
          accumulator[amountSeasonsAgo] = []
        }
        accumulator[amountSeasonsAgo] = [...accumulator[amountSeasonsAgo], stats]
        return accumulator
      }, {})

  const average = (array) => array.reduce((a, b) => a + b) / array.length
  const getAveragedStats = (statsArray, weight = 1) => {
    const statNames = Object.keys(statsArray[0])
    return statNames
      .filter(statName => statName !== 'position')
      .reduce((accumulator, statName) => {
        accumulator[statName] = average(statsArray.map(statsSet => statsSet[statName])) * weight
        return accumulator
      }, {})
  }

  const playedGameAges = Object.keys(statsPerAge)

  let averagedStats
  switch (playedGameAges.length) {
    case 0: {
      averagedStats = {}
    } break
    case 1: {
      // Games in 1 season exists, including current
      averagedStats = getAveragedStats(statsPerAge[playedGameAges[0]])
    } break
    case 2: {
      const [firstAge, secondAge] = playedGameAges

      const age1Average = getAveragedStats(statsPerAge[firstAge], 0.5)
      const age2Average = getAveragedStats(statsPerAge[secondAge], 0.3)

      averagedStats = combineWeightedStats(age1Average, age2Average)
    } break
    default: {
      const [firstAge, secondAge, ...otherAges] = playedGameAges

      const age1Average = getAveragedStats(statsPerAge[firstAge], 0.5)
      const age2Average = getAveragedStats(statsPerAge[secondAge], 0.3)

      const mappedRest = otherAges.flatMap(age => statsPerAge[age])
      const restAgesAverage = getAveragedStats(mappedRest, 0.2)

      averagedStats = combineWeightedStats(age1Average, age2Average, restAgesAverage)
    }
  }

  Object.keys(averagedStats).map(statName => renameObjectKey(averagedStats, statName, `weighted_average_${camelToSnakeCase(statName)}`))
  return averagedStats
}

const getRecentForm = (pastSortedGameItems) => {
  const clonedGames = JSON.parse(JSON.stringify(pastSortedGameItems.slice(-10)))
  const recentStats = clonedGames.map(({ stats }) => stats)

  const applyRecentFormWeights = (statsSet, index) => {
    const weights = {
      0: 0.16,
      1: 0.15,
      2: 0.14,
      3: 0.13,
      4: 0.11,
      5: 0.09,
      6: 0.07,
      7: 0.06,
      8: 0.05,
      9: 0.04,
    }
    const weight = weights[index]

    delete statsSet.position

    Object.entries(statsSet)
      .filter(([_, statValue]) => typeof statValue === 'number')
      .forEach(([statName, _]) => statsSet[statName] *= weight)
    return statsSet
  }

  const weightedStats = recentStats.map(applyRecentFormWeights)
  const averagedStats = combineWeightedStats(...weightedStats)

  Object.keys(averagedStats).map(statName => renameObjectKey(averagedStats, statName, `recent_form_${camelToSnakeCase(statName)}`))
  return {
    meta: {
      gameIds: clonedGames.map(({ id }) => id),
    },
    stats: averagedStats
  }
}

const getCurrentGameStats = (stats) => {
  const clonedStats = JSON.parse(JSON.stringify(stats))
  Object.keys(clonedStats).map(statName => renameObjectKey(clonedStats, statName, `current_game_${camelToSnakeCase(statName)}`))
  return clonedStats
}

app.get('/data/game/:gameId', async function (req, res) {
  const { gameId } = req.params
  const { limit, force } = req.query
  const variables = { id: gameId }

  /** @type {import('node-fetch').RequestInit} */
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': GRAPHQL_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query: GET_MODEL_DATA_FOR_GAME, variables })
  }

  const request = new Request(GRAPHQL_ENDPOINT, options)

  const apiResponse = await fetch(request)
  const body = await apiResponse.json()

  if (body.errors) {
    console.error('Failed to get game with ID ' + gameId, {
      errors: body.errors,
      body: JSON.stringify(body, null, 2),
      variables,
    })
    throw body.errors
  }

  const {
    nhlID: mainGameNhlId,
    awayTeamID,
    homeTeamID,
    state: gameState,
    startTime,
    awayScore,
    homeScore,
    season: {
      id: mainGameSeasonId,
      nhlID: mainGameSeasonNhlId,
    },
    players: {
      items: originalPlayerItems,
    },
    teams: {
      items: teams,
    },
  } = body.data.getGame

  if (force !== 'true' && await modelFileExists(mainGameNhlId, mainGameSeasonNhlId)) {
    const result = {
      meta: {
        resultFromFile: true,
      },
      playerRows: await downloadModelFile(mainGameNhlId, mainGameSeasonNhlId),
    }
    console.log('Result', JSON.stringify(result, null, 2))
    return res.json(result)
  }

  let playerItems = originalPlayerItems
  if (!playerItems.length) {
    const awayTeam = teams.map(({ team }) => team).find(({ id }) => awayTeamID === id)
    const homeTeam = teams.map(({ team }) => team).find(({ id }) => homeTeamID === id)

    let gameCenterData
    try {
      gameCenterData = await nhlApi.getGameCenterData(mainGameNhlId)
    } catch (error) {
      if (error.type === 'invalid-json') {
        console.warn('NHL API failed to return game data', {
          gameId,
          gameNhlId: mainGameNhlId,
          error: JSON.stringify(error, null, 2),
        })
        return res.json({
          meta: {
            resultFromFile: false,
          },
          errors: [error],
          playerRows: []
        })
      }

      throw error
    }

    const { matchup } = gameCenterData
    const awayTeamScratches = matchup?.gameInfo?.awayTeam?.scratches ? matchup.gameInfo.awayTeam.scratches : []
    const homeTeamScratches = matchup?.gameInfo?.homeTeam?.scratches ? matchup.gameInfo.homeTeam.scratches : []
    const scratchedPlayerNhlIds = [...awayTeamScratches, ...homeTeamScratches].map(({ id: nhlId }) => nhlId)

    const awayTeamRoster = await nhlApi.getTeamRoster(awayTeam.abbrev, mainGameSeasonNhlId)
    const homeTeamRoster = await nhlApi.getTeamRoster(homeTeam.abbrev, mainGameSeasonNhlId)


    const mapRosterIds = ({ forwards, defensemen, goalies }) => [...forwards, ...defensemen, ...goalies].map(({ id: nhlID }) => nhlID)
    const activeAwayTeamRosterNhlIds = mapRosterIds(awayTeamRoster).filter(nhlId => !scratchedPlayerNhlIds.includes(nhlId))
    const activeHomeTeamRosterNhlIds = mapRosterIds(homeTeamRoster).filter(nhlId => !scratchedPlayerNhlIds.includes(nhlId))

    const playerRowsWithTeamSide = [
      ...activeAwayTeamRosterNhlIds.map(nhlID => ({ nhlID, teamSide: 'AWAY' })),
      ...activeHomeTeamRosterNhlIds.map(nhlID => ({ nhlID, teamSide: 'HOME' })),
    ]

    playerItems = await Promise.all(playerRowsWithTeamSide.map(async ({ nhlID, teamSide }) => {
      const variables = { nhlID }

      /** @type {import('node-fetch').RequestInit} */
      const options = {
        method: 'POST',
        headers: {
          'x-api-key': GRAPHQL_API_KEY,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ query: GET_PLAYER_ID, variables })
      }

      const request = new Request(GRAPHQL_ENDPOINT, options)

      const apiResponse = await fetch(request)
      const body = await apiResponse.json()

      if (body.errors) {
        console.error('Failed to get player with ID ' + nhlID, {
          errors: body.errors,
          body: JSON.stringify(body, null, 2),
          variables,
        })
        throw body.errors
      }

      if (!body.data.playersByNhlID.items.length) {
        console.warn(`No player with NHL ID ${nhlID} exists, skipping`, {
          gameId,
          gameNhlId: mainGameNhlId,
          body: JSON.stringify(body, null, 2),
          query: GET_PLAYER_ID,
          variables,
        })
        return null
      }

      const id = body.data.playersByNhlID.items[0].id
      return { playerID: id, teamSide, stats: null }
    }))
  }

  playerItems = playerItems.filter(playerItem => playerItem !== null)
  let recentFormGameIds = []

  const playerRows = await Promise.all(playerItems.map(async ({
    playerID,
    teamSide,
    stats: gameStats,
  }) => {
    const getPlayerHistoricalStats = async (playerId) => {
      const variables = { playerId: playerId, nextToken: undefined }

      let allItems = []
      while (variables.nextToken !== null) {
        /** @type {import('node-fetch').RequestInit} */
        const options = {
          method: 'POST',
          headers: {
            'x-api-key': GRAPHQL_API_KEY,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ query: GET_PLAYER_HISTORICAL_STATS, variables })
        }

        const request = new Request(GRAPHQL_ENDPOINT, options)

        const apiResponse = await fetch(request)
        const body = await apiResponse.json()

        if (body.errors) {
          console.error('Failed to get historical stats for player ID ' + playerId, {
            errors: body.errors,
            body: JSON.stringify(body, null, 2),
            variables,
          })
          throw body.errors
        }

        const { nextToken, items } = body.data.playerGamesByPlayerIDAndGameID
        allItems = [...allItems, ...items]
        variables.nextToken = nextToken
      }
      return allItems
    }

    const hasGameRelationship = (playerGame) => {
      if (!playerGame.game) {
        console.warn(`PlayerGame doesn't have a game relationship`, playerGame)
        return false
      }
      return true
    }
    const hasTimeOnIce = ({ stats: { timeOnIce } }) => timeOnIce
    const isPastGameItem = ({ game: { nhlID } }) => nhlID < mainGameNhlId
    const sortByNhlID = (gameItemA, gameItemB) => gameItemA.game.nhlID - gameItemB.game.nhlID
    const convertTimeOnIceToInteger = (gameItem) => {
      const clone = JSON.parse(JSON.stringify(gameItem))
      clone.stats.timeOnIce = timeOnIceStringToDecimal(clone.stats.timeOnIce)
      return clone
    }

    const allGameItems = await getPlayerHistoricalStats(playerID)

    const pastSortedGameItems = allGameItems
      .filter(hasGameRelationship)
      .filter(hasTimeOnIce)
      .filter(isPastGameItem)
      .sort(sortByNhlID)
      .map(convertTimeOnIceToInteger)

    let gamesToFill = 10 - pastSortedGameItems.length
    while (gamesToFill > 0) {
      pastSortedGameItems.unshift({
        game: {
          season: {
            nhlID: mainGameSeasonNhlId,
          },
        },
        stats: {
          position: null,
          goals: null,
          assists: null,
          points: null,
          plusMinus: null,
          penaltyMinutes: null,
          timeOnIce: null,
          corsiFor: null,
          corsiAgainst: null,
          fenwickForPercent: null,
          fenwickForPercentRelative: null,
          savePercentage: null,
          goalsAgainst: null,
        },
      })
      gamesToFill--
    }

    if (gameStats?.timeOnIce) {
      gameStats.timeOnIce = timeOnIceStringToDecimal(gameStats.timeOnIce)
    }

    const position = pastSortedGameItems
      .map(({ stats: { position } }) => position)
      .filter(position => !!position)
      .at(0)

    if (!position) {
      console.warn('Could not get position from pastSortedGameItems', {
        playerID,
        mostRecentItem: pastSortedGameItems[0],
        mainGameNhlId,
        allNhlGameIds: allGameItems.map(gameItem => gameItem?.game?.nhlID),
        filteredGamesAmount: pastSortedGameItems.length,
        nonNullFilteredGamesAmount: pastSortedGameItems.filter(item => item.stats.position).length,
      })
    }

    const recentForm = getRecentForm(pastSortedGameItems)
    recentFormGameIds = [...recentFormGameIds, { playerId: playerID, gameIds: recentForm.meta.gameIds.filter(gameId => gameId) }]

    const currentGameStats = gameStats ? getCurrentGameStats(gameStats) : []

    return {
      game_id: gameId,
      start_time: startTime,
      player_id: playerID,
      position,
      plays_for_home_team: teamSide === 'HOME' ? 1 : 0,
      home_team_won: ['FINAL', 'OFF'].includes(gameState) ? awayScore < homeScore ? 1 : 0 : null,

      total_games: pastSortedGameItems.filter(({ stats }) => stats.position).length,
      is_goaltender: position ? position === 'G' ? 1 : 0 : null,
      is_forward: position ? ['R', 'L', 'C'].includes(position) ? 1 : 0 : null,

      ...getWeightedAverages(pastSortedGameItems, mainGameSeasonNhlId),
      ...recentForm.stats,
      ...currentGameStats,
    }
  }))

  const playersCount = playerItems.length

  let fileUploadResult = {}
  if (playerRows.length) {
    fileUploadResult = await uploadModelFile(mainGameNhlId, mainGameSeasonNhlId, JSON.stringify(playerRows))
  }
  const result = {
    meta: {
      playersCount,
      rows: playerRows.length,
      fileKey: fileUploadResult.Key,
      fileBucket: fileUploadResult.Bucket,
      resultFromFile: false,
      recentFormGameIds,
    },
    game: {
      id: gameId,
      state: gameState,
      result: {
        awayScore,
        homeScore,
      }
    },
    playerRows,
  }

  console.log('Result', JSON.stringify(result, null, 2))
  res.json(result)
})

app.listen(3000, function () {
  console.log("App started")
})

module.exports = app
