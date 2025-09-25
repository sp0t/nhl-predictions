const { default: fetch } = require('node-fetch');

const getPlayerGameStats = async (nhlApiGame) => {
    const { startTimeUTC } = nhlApiGame

    let fromDate = new Date(startTimeUTC)
    fromDate.setHours(fromDate.getHours() - 1)

    let toDate = new Date(startTimeUTC)
    toDate.setHours(toDate.getHours() + 20)

    let result = []

    const { awayTeam: { abbrev: awayTeamAbbrev }, homeTeam: { abbrev: homeTeamAbbrev } } = nhlApiGame
    await Promise.all([awayTeamAbbrev, homeTeamAbbrev].map(async (teamAbbreviation) => {
        const url = `https://api.puckiq.com/woodmoney?from_date=${fromDate.valueOf()}&to_date=${toDate.valueOf()}&team=${teamAbbreviation}`

        let responseBody
        try {
            const apiResponse = await fetch(url, { headers: { "Content-Type": "application/json" } })
            responseBody = await apiResponse.json()
        } catch (error) {
            console.error('Failed to fetch game stats from PuckIQ', {
                url
            })
            throw error
        }
        console.log('PuckIQ response', { results: responseBody.results, url })
        result = [...result, ...responseBody.results
            .filter(({ woodmoneytier }) => woodmoneytier === 'All')
            .map(({
                games_played: gamesPlayed,
                player_id: playerId,
                ca: corsiAgainst,
                cf: corsiFor,
                ffpct: fenwickForPercent,
                dffpctrc: fenwickForPercentRelative
            }) => {
                if (gamesPlayed !== 1) {
                    throw 'gamesPlayed is ' + gamesPlayed
                }

                return {
                    playerId,
                    corsiFor,
                    corsiAgainst,
                    fenwickForPercent,
                    fenwickForPercentRelative,
                }
            })]
    }))
    console.log('PuckIQ result', result)

    return result
}

module.exports = { getPlayerGameStats }