const { game, playerGame } = require('./datasources/databaseApi')

const cleanUp = async (playerGameIds) => {
    try {
        await Promise.all(playerGameIds.map(async (playerGameId) => await playerGame.remove(playerGameId)),)
    } catch (error) {
        console.error('Error while cleaning up game ID ' + gameId)
        throw error
    }
}

module.exports = cleanUp
