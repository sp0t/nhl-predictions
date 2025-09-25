const cheerio = require('cheerio');
const limit = require("simple-rate-limiter")

const limitedFetch = limit.promise(require('node-fetch')).to(1).per(1_000)

const tryParseNumber = (value) => {
    const parsed = +value;
    try {
        return value.trim() === "" ? value : isNaN(parsed) ? value : parsed;
    } catch (error) {
        console.error('Failed to parse number', value)
        throw error
    }
}

const cleanString = (dirtyString) => {
    try {
        return dirtyString
            .replace('&nbsp;', ' ')
            .trim()
            .normalize('NFKC')
    } catch (error) {
        console.error('Failed to clean string', dirtyString)
        throw error
    }
}

const scrape = async (gameNhlID, seasonNhlID, awayTeamAbbreviation, homeTeamAbbreviation) => {
    const gameUrlString = ("" + gameNhlID).slice(-5)
    const url = `https://www.naturalstattrick.com/game.php?season=${seasonNhlID}&game=${gameUrlString}&view=limited`
    console.log(`Fetching ${url}`)
    let data
    try {
        let response = await limitedFetch(url, {
            headers: {
                'User-Agent': "Googlebot/2.1 (+http://www.google.com/bot.html)"
            },
        })

        if (!response.ok) {
            let retriesLeft = 10
            console.log('Response not ok, retrying', { retriesLeft, response })
            await new Promise(resolve => {
                let interval = setInterval(async () => {
                    response = await limitedFetch(url, {
                        headers: {
                            'User-Agent': "Googlebot/2.1 (+http://www.google.com/bot.html)"
                        },
                    })

                    if (response.ok) {
                        clearInterval(interval)
                        resolve()
                    }

                    if (retriesLeft-- === 0) {
                        console.error(`Couldn't scrape data from naturalstattrick`, url)
                        throw "Couldn't scrape data from naturalstattrick"
                    }
                }, 1_000)
            })
        }

        data = await response.text()
    } catch (error) {
        console.error('Failed to fetch from ' + url)
        throw error
    }
    console.log('Mapping scraped data')

    const teamAbbreviationMappings = {
        'NJD': 'NJ',
        'SJS': 'SJ',
        'TBL': 'TB',
        'LAK': 'LA',
    }
    const mapTeamAbbreviation = (abbreviation) => teamAbbreviationMappings[abbreviation] ? teamAbbreviationMappings[abbreviation] : abbreviation
    const awayTeamMappedAbbreviation = mapTeamAbbreviation(awayTeamAbbreviation)
    const homeTeamMappedAbbreviation = mapTeamAbbreviation(homeTeamAbbreviation)

    const $ = cheerio.load(data)

    const availableAbbreviations = $(`.tall table`).toArray().map(node => node.attribs.id).filter(id => id?.endsWith('shall')).map(id => id.replace(/[^A-Z]+/g, ""))
    if (!availableAbbreviations.length) {
        throw 'Game is missing stats'
    }

    if (!availableAbbreviations.includes(awayTeamMappedAbbreviation) || !availableAbbreviations.includes(homeTeamMappedAbbreviation)) {
        console.error('Scraped team abbreviations do not include expected ones', {
            awayTeamMappedAbbreviation,
            homeTeamMappedAbbreviation,
            availableAbbreviations,
            awayIncluded: availableAbbreviations.includes(awayTeamMappedAbbreviation),
            homeIncluded: availableAbbreviations.includes(homeTeamMappedAbbreviation),
        })
        throw 'Unknown abbreviations'
    }

    const awaySkaters = $(`.tall #tb${awayTeamMappedAbbreviation}oiall tbody tr`)
    const awayGoalies = $(`.tall #tb${awayTeamMappedAbbreviation}stgall tbody tr`)
    
    const homeSkaters = $(`.tall #tb${homeTeamMappedAbbreviation}oiall tbody tr`)
    const homeGoalies = $(`.tall #tb${homeTeamMappedAbbreviation}stgall tbody tr`)

    let rawData = $('<div>', { id: 'root' })
    rawData.append(awaySkaters.clone())
    rawData.append(awayGoalies.clone())
    rawData.append(homeSkaters.clone())
    rawData.append(homeGoalies.clone())
    rawData = rawData.html()

    const playerHasFenwick = ({ fenwickForPercent, fenwickForPercentRelative }) => fenwickForPercent !== '-' && fenwickForPercentRelative !== '-'
    const goalieHasSavePercentage = (({ savePercentage }) => savePercentage !== '-')

    const mapSkaters = (players) => players.toArray()
        .map(tr => tr.children)
        .map(children => {
            try {
                return [...children]
                    .map(td => $(td).text())
                    .filter(text => text !== '\n')
                    .map(cleanString)
                    .map(tryParseNumber)
            } catch (error) {
                console.error('Failed to map skaters from tr', { children: [...children] })
                throw error
            }
        })
        .map(playerStats => (
            {
            name: playerStats[0],
            position: playerStats[1],
            // timeOnIce: playerStats[2],
            corsiFor: playerStats[3],
            corsiAgainst: playerStats[4],
            // fenwickFor: playerStats[7],
            // fenwickAgainst: playerStats[8],
            fenwickForPercent: playerStats[9],
            fenwickForPercentRelative: playerStats[10],
        }))
        .filter(playerHasFenwick)

    const mapGoalies = (goalies) => goalies.toArray()
        .map(tr => [...tr.children]
            .map(td => $(td).text())
            .filter(text => text !== '\n')
            .map(cleanString)
            .map(tryParseNumber)
        )
        .map(playerStats => ({
            name: playerStats[0],
            position: 'G',
            // shotsAgainst: playerStats[2],
            // saves: playerStats[3],
            goalsAgainst: playerStats[4],
            savePercentage: playerStats[6],
        }))
        .filter(goalieHasSavePercentage)

    const result = {
        awayTeam: {
            skaters: [],
            goalies: [],
        },
        homeTeam: {
            skaters: [],
            goalies: [],
        },
    }

    try {
        result.awayTeam.skaters = mapSkaters(awaySkaters.clone())
        if (!result.awayTeam.skaters?.length) {
            throw `Couldn't find any skaters for awayTeam`
        }
    } catch (error) {
        console.error(`Failed to map away team skaters`, { abbreviation: awayTeamMappedAbbreviation, url })
        throw error
    }

    try {
        result.awayTeam.goalies = mapGoalies(awayGoalies.clone())
        if (!result.awayTeam.goalies?.length) {
            throw `Couldn't find any goalies for awayTeam`
        }
    } catch (error) {
        console.error(`Failed to map away team goalies`, { abbreviation: awayTeamMappedAbbreviation, url })
        throw error
    }

    try {
        result.homeTeam.skaters = mapSkaters(homeSkaters.clone())
        if (!result.homeTeam.skaters?.length) {
            throw `Couldn't find any skaters for homeTeam`
        }
    } catch (error) {
        console.error(`Failed to map home team skaters`, { abbreviation: homeTeamMappedAbbreviation, url })
        throw error
    }

    try {
        result.homeTeam.goalies = mapGoalies(homeGoalies.clone())
        if (!result.homeTeam.goalies?.length) {
            throw `Couldn't find any goalies for homeTeam`
        }
    } catch (error) {
        console.error(`Failed to map home team goalies`, { abbreviation: homeTeamMappedAbbreviation, url })
        throw error
    }


    return result
}

module.exports = { scrape }