import { Season as SeasonType, Team } from '@/app/API'
import config from '@/app/amplifyconfiguration.json'
import * as queries from '@/app/graphql/queries'
import { generateServerClientUsingCookies } from '@aws-amplify/adapter-nextjs/api'
import { cookies } from 'next/headers'
import SeasonComponent from './Season'
import UpdateSeasonsButton from './UpdateSeasonsButton'
import UpdateTeamsButton from './UpdateTeamsButton'

const cookiesClient = generateServerClientUsingCookies({
    config,
    cookies
})

async function getTeams(): Promise<Team[]> {
    'use server'
    const { data, errors } = await cookiesClient.graphql({
        query: queries.listTeams
    })
    if (errors) console.error('Error fetching teams', errors)

    const teams = data.listTeams.items
    return teams
}

async function getSeasons(): Promise<SeasonType[]> {
    'use server'
    const { data, errors } = await cookiesClient.graphql({
        query: queries.listSeasons,
        variables: {
            limit: 300,
        }
    })
    if (errors) console.error('Error fetching seasons', errors)

    const seasons = data.listSeasons.items
    return seasons
}

const Seasons = async () => {
    const seasons = await getSeasons()
    const teams = await getTeams()
    const interestingSeasons = seasons
        .sort((s1: SeasonType, s2: SeasonType) => s1.nhlID - s2.nhlID)
        .slice(-6, seasons.length)

    return (
        <div className='space-y-2'>
            <h1 className='text-xl'>Seasons</h1>
            {(!teams) || teams.length === 0 ? (
                <div>
                    <p>No teams found, <UpdateTeamsButton>click here</UpdateTeamsButton> to download from NHL.</p>
                </div>
            ) :
                (!interestingSeasons || interestingSeasons.length === 0) ? (
                    <div>
                        <p>No seasons found, <UpdateSeasonsButton>click here</UpdateSeasonsButton> to download from NHL.</p>
                    </div>
                ) : (
                    <div>
                        <div>
                            {interestingSeasons.map((season: SeasonType) => <SeasonComponent season={season} key={season.id} />)}
                        </div>
                        <div>
                            <UpdateSeasonsButton>Click here</UpdateSeasonsButton> to check for new seasons from NHL.
                        </div>
                    </div>
                )
            }
        </div>
    )
}

export default Seasons