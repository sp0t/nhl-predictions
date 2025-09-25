const nhlApi = require('./dataSources/nhlApi')
const databaseApi = require('./dataSources/databaseApi')

const NON_LEAGUE_TEAMS = ['KLH', 'SCB', 'LAU', 'EIS']

module.exports = async function (teamId, seasonId, limit, res) {
    console.log('Fetching database entries, limit: ' + limit)
    let [
        databaseSeason,
        databaseTeams,
        databaseGames,
    ] = await Promise.all([
        databaseApi.getSeason(seasonId),
        databaseApi.listTeams(),
        databaseApi.findGamesForTeamSeason(teamId, seasonId),
    ])

    if (!databaseSeason) {
        throw `Couldn't find season ${seasonId} in database`
    }
    const databaseTeam = databaseTeams.find(({ id }) => id === teamId)
    if (!databaseTeam) {
        throw `Couldn't find team ${teamId} in database`
    }

    console.log('Fetching season games from NHL API', { databaseTeam, databaseSeason })
    const { games: apiGames } = await nhlApi.getTeamSeasonGames(databaseTeam.abbrev, databaseSeason.nhlID)

    const isNew = (apiGame) => !databaseGames.find(databaseGame => databaseGame.nhlID === apiGame.id)
    const isAgainstLeagueTeam = ({ awayTeam, homeTeam }) => !NON_LEAGUE_TEAMS.includes(awayTeam.abbrev) && !NON_LEAGUE_TEAMS.includes(homeTeam.abbrev)
    let newApiGames = apiGames.filter(isNew).filter(isAgainstLeagueTeam)

    if (limit && newApiGames.length > limit) {
        newApiGames.length = limit
    }

    console.log(`Inserting ${newApiGames.length} games into database`)

    const result = {
        insertedGames: []
    }

    await Promise.all(newApiGames.map(async (apiGame) => {
        const insertedGame = await databaseApi.insertGame(apiGame, databaseSeason.id, databaseTeams)
        result.insertedGames = [...result.insertedGames, { nhlID: apiGame.id, ...insertedGame }]
    }))

    console.log('Result', JSON.stringify(result, null, 2))
    res.json({
        statusCode: 200,
        result,
    })
}