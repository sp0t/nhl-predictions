'use client'

import { Game, Team } from '@/app/API'
import * as queries from '@/app/graphql/queries'
import { generateClient } from 'aws-amplify/api'
import { useQueryState } from 'nuqs'
import { useEffect, useState } from 'react'
import SelectedGame from './selectedGame/SelectedGame'

const client = generateClient()

const QUERY_LIST_GAMES = /* GraphQL */ `
query LIST_GAMES($limit: Int, $nextToken: String, $filter: ModelGameFilterInput = {}) {
    listGames(limit: $limit, nextToken: $nextToken, filter: $filter) {
      items {
        __typename
        id
        nhlID
        startTime
        state
        awayScore
        homeScore
        teams {
          items {
            team {
              id
              nhlID
              abbrev
              fullName
            }
          }
        }
        awayTeamID
        homeTeamID
        importState
        season {
          id
          nhlID
        }
      }
      nextToken
    }
  }  
`

type ListGamesResponse = {
    data: {
        listGames: {
            items: Game[],
            nextToken: string,
        },
    },
    errors: any,
}

const getGames = async (date: Date): Promise<Game[]> => {
    const endDate = new Date(date)
    endDate.setHours(23, 59, 59, 999)
    const startDate = new Date(endDate)
    startDate.setDate(startDate.getDate() - 1)

    const variables: any = {
        filter: {
            startTime: {
                between: [
                    startDate.toISOString(),
                    endDate.toISOString(),
                ],
            },
        },
        nextToken: undefined,
        limit: 3000,
    }

    let games: Game[] = []
    while (variables.nextToken !== null) {
        const { data, errors } = await client.graphql({
            query: QUERY_LIST_GAMES,
            variables,
        }) as ListGamesResponse
        if (errors) console.error('Error fetching games', errors)
        games = [...games, ...data.listGames.items]
        variables.nextToken = data.listGames.nextToken
    }

    return games
}

const getTeam = async (id: string): Promise<Team> => {
    const { data, errors } = await client.graphql({
        query: queries.getTeam,
        variables: { id },
    })
    if (errors) console.error('Error fetching games', errors)

    return data.getTeam as Team
}

const dateFormatter = Intl.DateTimeFormat('en', {
    timeStyle: 'short',
    timeZone: 'America/Los_Angeles',
})

const sortGamesByStartTime = (gameA: Game, gameB: Game): number => {
    const startTimeA = new Date(gameA.startTime).valueOf()
    const startTimeB = new Date(gameB.startTime).valueOf()
    return startTimeA - startTimeB
}

export type GameWithTeams = Game & {
    teams: Team[],
    homeTeam: Team,
    awayTeam: Team,
    season: {
        id: string,
        nhlID: string,
    },
}

const GameList = ({ date }: { date: Date }) => {
    const [games, setGames] = useState<GameWithTeams[]>()
    const [loading, setLoading] = useState(true)
    const [selectedGameId, setSelectedGameId] = useQueryState('selectedGame')

    useEffect(() => {
        const loadData = async () => {
            setGames([])
            setLoading(true)
            let newGames = await getGames(date) as GameWithTeams[]
            newGames = newGames.map((game) => {
                const availableTeams = game.teams!.items.map(teamGame => teamGame?.team)
                game.homeTeam = availableTeams!.find(team => team!.id === game.homeTeamID)!
                game.awayTeam = availableTeams!.find(team => team!.id === game.awayTeamID)!
                return game
            })
            setGames(newGames)
            setLoading(false)
        }
        loadData()
    }, [date])

    const setSelected = (gameId: string) => {
        setSelectedGameId(gameId)
    }

    const closeSelectedGame = () => {
        setSelectedGameId(null)
    }

    return (
        <div>
            {loading ? (
                <div>Loading...</div>
            ) : (!games || games.length === 0) && (
                <p>No games.</p>
            )}
            <div>
                {games?.sort(sortGamesByStartTime).map((game: GameWithTeams) => {
                    const startTime = dateFormatter.format(new Date(game.startTime))
                    return (
                        <div
                            key={game.id}
                            className="my-3 py-3 px-5 bg-white rounded"
                        >
                            <div>
                                <button
                                    onClick={() => selectedGameId === game.id ? closeSelectedGame() : setSelected(game.id)}
                                >
                                    {startTime} PST - {game.awayTeam.fullName} @ {game.homeTeam.fullName}
                                </button>
                            </div>
                            {selectedGameId === game.id && (
                                <SelectedGame game={game} />
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default GameList