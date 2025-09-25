const { default: fetch } = require('node-fetch')

const getTeamRoster = async (teamAbbreviation, seasonNhlId) => {
    const apiResponse = await fetch(`https://api-web.nhle.com/v1/roster/${teamAbbreviation}/${seasonNhlId}`)
    return await apiResponse.json()
}

const getGameCenterData = async (gameNhlID) => {
    const apiResponse = await fetch(`https://api-web.nhle.com/v1/gamecenter/${gameNhlID}/landing`)
    return await apiResponse.json()
}

module.exports = { getTeamRoster, getGameCenterData }