const cheerio = require('cheerio')
const fetch = require('node-fetch')

const getPlayByPlay = async (nhlApiGame) => {
    const gameNumber = nhlApiGame.id.toString().slice(-5)
    const url = `https://www.nhl.com/scores/htmlreports/${nhlApiGame.season}/PL0${gameNumber}.HTM`
    let data
    console.log('playByPlay url', url)
    try {
        // This doesn't work because they for some reason have Cloudflare scraping protection
        const response = await fetch(url)
        console.log('response', response)
        data = await response.text()
    } catch (error) {
        console.error('Failed to fetch NHL HTML game report from ' + url)
        throw error
    }

    const $ = cheerio.load(data)

    return $('body').text()
}

module.exports = { getPlayByPlay }