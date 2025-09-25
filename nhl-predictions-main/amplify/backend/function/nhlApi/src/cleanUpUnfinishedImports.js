const databaseApi = require('./dataSources/databaseApi')

module.exports = async (games) => {
    const unfinishedImportGames = games.filter(game => !game.finishedImport)
    if (unfinishedImportGames.length) {
        console.log(`Found ${unfinishedImportGames.length} unfinished import games in the database, cleaning up`)
        await Promise.all(unfinishedImportGames.map(async ({ id: gameId }) => {
            const playerGames = await databaseApi.findPlayerGamesForGame(gameId)
            Promise.all(playerGames.map(async ({ id: playerGameId }) => await databaseApi.deletePlayerGame(playerGameId)))
            await databaseApi.deleteGame(gameId)
        }))
    }

    return games.filter(game => game.finishedImport)
}