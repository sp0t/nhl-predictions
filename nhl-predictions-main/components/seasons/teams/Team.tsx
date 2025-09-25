'use client'

import { ImportState, Season, Team as TeamType } from '@/app/API'
import * as mutations from '@/app/graphql/mutations'
import { generateClient, get } from "aws-amplify/api"
import { useCallback, useEffect, useState } from 'react'

const client = generateClient()

type UpdateTeamSeasonGamesResponse = {
    result: { insertedGames: number[] },
    statusCode: number,
}

type UpdateTeamSeasonGameStatusesResponse = {
    body: { id: string, importState: string }[],
    statusCode: number,
}

type ImportStatus = { [x: string]: number; }

const possibleImportStates = [
    ImportState.NEW.toString(),
    ImportState.STARTED.toString(),
    ImportState.FAILED.toString(),
    ImportState.RETRYING.toString(),
    ImportState.COMPLETED.toString(),
]

const QUERY_TEAM_GAMES_BY_TEAM_ID = /* GraphQL */ `
query TeamGamesByTeamId($teamId: ID!, $nextToken: String) {
    teamGamesByTeamId(teamId: $teamId, nextToken: $nextToken) {
      nextToken
      items {
        game {
          id
          importState
          players {
            items {
              id
            }
          }
          teams {
            items {
              id
            }
          }
        }
      }
    }
  }
`

const Team = ({ team, season, importing, onImportFinish }: { team: TeamType, season: Season, importing: boolean, onImportFinish: Function }) => {
    const [response, setResponse] = useState<UpdateTeamSeasonGamesResponse | null>(null)
    const [importStatus, setImportStatus] = useState<ImportStatus | null>(null)
    const [completedImport, setCompletedImport] = useState<boolean>(false)

    const updateTeamSeasonGames = useCallback(async (): Promise<void> => {
        try {
            const request = get({
                apiName: 'dataImport',
                path: `/import/teams/${team.id}/seasons/${season.id}/games?limit=999`,
            })
            const response = await request.response
            const result = await response.body.json() as UpdateTeamSeasonGamesResponse
            console.log('Update teams season games', result)
            setResponse(result)
        } catch (error) {
            console.error('Failed to import team season games', error)
            setResponse({
                result: {
                    insertedGames: [],
                },
                statusCode: 404,
            })
            throw error
        }
    }, [team, season, setResponse])

    const checkTeamSeasonGameStatuses = useCallback(async (): Promise<ImportStatus> => {
        try {
            const request = get({
                apiName: 'dataImport',
                path: `/import/teams/${team.id}/seasons/${season.id}/games/status`,
            })
            const response = await request.response
            const result = await response.body.json() as UpdateTeamSeasonGameStatusesResponse
            console.log('Check status for teams season games', result)
            const stateCounts = {
                [ImportState.NEW.toString()]: 0,
                [ImportState.STARTED.toString()]: 0,
                [ImportState.FAILED.toString()]: 0,
                [ImportState.RETRYING.toString()]: 0,
                [ImportState.COMPLETED.toString()]: 0,
            }
            Object.keys(stateCounts).map((state) =>
                stateCounts[state] = result.body
                    .map(({ importState }) => importState)
                    .filter(importState => importState === state)
                    .length
            )
            setImportStatus(stateCounts)
            return stateCounts
        } catch (error) {
            console.error('Failed to check status for team season games', error)
            throw error
        }
    }, [team, season, setImportStatus])

    const cleanUp = async (): Promise<void> => {
        type TeamGameItem = {
            game: {
                id: string,
                importState: string,
                players: {
                    items: { id: string }[],
                },
                teams: {
                    items: { id: string }[],
                }
            }
        }

        const variables: { teamId: string, nextToken: string | undefined | null } = {
            teamId: team.id,
            nextToken: undefined,
        }

        let teamGames: TeamGameItem[] = []
        while (variables.nextToken !== null) {
            const response = await client.graphql({
                query: QUERY_TEAM_GAMES_BY_TEAM_ID,
                variables,
            })

            const { errors, data } = response as {
                data: {
                    teamGamesByTeamId: {
                        nextToken: string | null,
                        items: TeamGameItem[],
                    },
                },
                errors: any[],
            }
            if (errors) {
                console.error('Error fetching team games by ID', errors)
                throw errors
            }
            const { teamGamesByTeamId: { items, nextToken } } = data
            teamGames = [...teamGames, ...items]
            variables.nextToken = nextToken
        }

        const staleGames: TeamGameItem[] = teamGames.filter(teamGame => teamGame.game.importState !== ImportState.COMPLETED)
        console.log(`Found ${staleGames.length} stale games to delete`)

        await Promise.all(staleGames.map(async (teamGame) => {
            const deleteTeamGame = async (teamGameId: string) => {
                console.log('Deleting teamGame', teamGameId)
                try {
                    const response = await client.graphql({
                        query: mutations.deleteTeamGame,
                        variables: {
                            input: {
                                id: teamGameId,
                            },
                        },
                    })
                    const { errors } = response
                    if (errors) {
                        console.error('Error deleteTeamGame', errors)
                        throw errors
                    }
                    console.log('Deleted teamGame', teamGameId)
                } catch (error) {
                    console.error('Failed to delete teamGame', teamGameId)
                    throw error
                }
            }

            const deletePlayerGame = async (playerGameId: string) => {
                console.log('Deleting playerGame', playerGameId)
                try {
                    const response = await client.graphql({
                        query: mutations.deletePlayerGame,
                        variables: {
                            input: {
                                id: playerGameId,
                            },
                        },
                    })
                    const { errors } = response
                    if (errors) {
                        console.error('Error deletePlayerGame', errors)
                        throw errors
                    }
                    console.log('Deleted playerGame', playerGameId)
                } catch (error) {
                    console.error('Failed to delete playerGame', playerGameId)
                    throw error
                }
            }

            const deleteGame = async (gameId: string) => {
                console.log('Deleting game', gameId)
                try {
                    const response = await client.graphql({
                        query: mutations.deleteGame,
                        variables: {
                            input: {
                                id: gameId,
                            },
                        },
                    })
                    const { errors } = response
                    if (errors) {
                        console.error('Error deleteGame', errors)
                        throw errors
                    }
                    console.log('Deleted game', gameId)
                } catch (error) {
                    console.error('Failed to delete game', gameId)
                    throw error
                }
            }

            await Promise.all(teamGame.game.teams.items.map(async ({ id }) => await deleteTeamGame(id)))
            await Promise.all(teamGame.game.players.items.map(async ({ id }) => await deletePlayerGame(id)))
            await deleteGame(teamGame.game.id)
        }))
        checkTeamSeasonGameStatuses()
    }

    useEffect(() => {
        let interval: NodeJS.Timeout | undefined

        const stopImporting = () => {
            if (interval) {
                clearInterval(interval)
            }
        }

        if (!importing) {
            stopImporting()
            return
        }
        const startImporting = async () => {
            if (interval) {
                return
            }

            await updateTeamSeasonGames()
            interval = setInterval(async () => {
                const result = await checkTeamSeasonGameStatuses()
                const unfinishedImports = possibleImportStates
                    .filter(stateName => stateName !== ImportState.COMPLETED.toString())
                    .map(stateName => result[stateName])
                    .reduce((a, b) => a + b)

                if (!unfinishedImports) {
                    setCompletedImport(true)
                    onImportFinish()
                }
            }, 2_000)
        }
        startImporting()

        return stopImporting
    }, [importing, checkTeamSeasonGameStatuses, onImportFinish, updateTeamSeasonGames])

    return (
        <div key={team.id} className='pt-3 pb-4 flex justify-between place-items-center space-x-5'>
            <div className='text-xl w-1/3'>{team.fullName}</div>
            {response?.statusCode && response!.statusCode !== 200 && (
                <div className='bg-red-400 text-white text-center p-2'>
                    <p>Error</p>
                    <p>Something went wrong, status code: {response!.statusCode}</p>
                </div>
            )}

            <table className='table-auto text-xs'>
                <thead>
                    <tr>
                        {possibleImportStates.map(statusName => (
                            <th key={statusName} className='p-2'>{statusName}</th>
                        ))}
                    </tr>
                </thead>
                <tbody className='text-center'>
                    {importStatus ? (
                        <tr>
                            {Object.keys(importStatus).map(status => (
                                <td key={status}>{importStatus[status]}</td>
                            ))}
                        </tr>
                    ) : (
                        <tr>
                            {importing ? (
                                <td colSpan={5}>Starting...</td>
                            ) : (
                                <td colSpan={5}>Not loaded</td>
                            )}
                        </tr>
                    )}
                </tbody>
            </table>
            <div className='flex flex-col space-y-2'>
                <button
                    onClick={checkTeamSeasonGameStatuses}
                    className='border-2 rounded px-1 py-0.5 text-xs'
                >Refresh</button>
                <button
                    onClick={updateTeamSeasonGames}
                    className='border-2 bg-white-400 rounded px-1 py-0.5 text-xs'
                >Import</button>
                <button
                    onClick={cleanUp}
                    className='bg-red-400 rounded px-1 py-0.5 text-xs'
                >Clean Up</button>
            </div>
        </div>
    )
}

export default Team