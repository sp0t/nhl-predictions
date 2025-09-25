const nhlApi = require('./dataSources/nhlApi')
const databaseApi = require('./dataSources/databaseApi')

const NON_LEAGUE_TEAMS = ['KLH', 'SCB', 'LAU', 'EIS']

const normalizeGameCenterData = (gameCenterData) => {
    const {
        gameState,
        startTimeUTC,
        awayTeam: {
            score: awayScore,
        },
        homeTeam: {
            score: homeScore,
        }
    } = gameCenterData
    return ({
        state: gameState,
        startTime: startTimeUTC,
        awayScore: awayScore === undefined ? null : awayScore,
        homeScore: homeScore === undefined ? null : homeScore,
    })
}
const normalizeDatabaseGame = (databaseGame) => {
    const { state, startTime, awayScore, homeScore } = databaseGame
    return ({ state, startTime, awayScore, homeScore })
}
const areDifferent = (databaseGame, gameCenterData) => {
    const isDifferent = JSON.stringify(normalizeGameCenterData(gameCenterData)) !== JSON.stringify(normalizeDatabaseGame(databaseGame))
    console.log('Compare', { gamecenter: normalizeGameCenterData(gameCenterData), db: normalizeDatabaseGame(databaseGame), isDifferent })
    return isDifferent
}

module.exports = async (gameId, res) => {
    const databaseGame = await databaseApi.getGame(gameId)

    const isAgainstLeagueTeam = ({ awayTeam, homeTeam }) => !NON_LEAGUE_TEAMS.includes(awayTeam.abbrev) && !NON_LEAGUE_TEAMS.includes(homeTeam.abbrev)
    if (!isAgainstLeagueTeam) {
        return res.json({
            statusCode: 400,
            errors: [
                {
                    message: `One of the teams is not a league team`,
                    data: { awayTeam, homeTeam, nonLeagueTeams: NON_LEAGUE_TEAMS }
                }
            ],
        })
    }

    const gameCenterData = await nhlApi.getGameCenterData(databaseGame.nhlID)

    if (!areDifferent(databaseGame, gameCenterData)) {
        return { updated: false }
    }

    await databaseApi.updateGame(gameId, gameCenterData)

    return {
        updated: true,
        old: normalizeDatabaseGame(databaseGame),
        new: normalizeGameCenterData(gameCenterData)
    }
}