const { default: fetch } = require('node-fetch')

const getSeasons = async () => {
    const apiResponse = await fetch('https://api-web.nhle.com/v1/season/')
    return await apiResponse.json()
}

const getTeams = async () => {
    const apiResponse = await fetch('https://api.nhle.com/stats/rest/en/team')
    const responseBody = await apiResponse.json()
    return responseBody.data
}

const getTeamSeasonGames = async (teamAbbrev, seasonNhlID) => {
    const apiResponse = await fetch(`https://api-web.nhle.com/v1/club-schedule-season/${teamAbbrev}/${seasonNhlID}`)
    return await apiResponse.json()
}

const getBoxScore = async (gameNhlID) => {
    const apiResponse = await fetch(`https://api-web.nhle.com/v1/gamecenter/${gameNhlID}/boxscore`)
    return await apiResponse.json()
}

const getPlayer = async (playerNhlID) => {
    const apiResponse = await fetch(`https://api-web.nhle.com/v1/player/${playerNhlID}/landing`)
    return await apiResponse.json()
}

const getGameCenterData = async (gameNhlID) => {
    const apiResponse = await fetch(`https://api-web.nhle.com/v1/gamecenter/${gameNhlID}/landing`)
    return await apiResponse.json()
}

module.exports = { getSeasons, getTeams, getTeamSeasonGames, getBoxScore, getPlayer, getGameCenterData }