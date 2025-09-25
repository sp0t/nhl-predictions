'use client'

import { get } from "aws-amplify/api"
import React from "react"
import { generateClient } from 'aws-amplify/api'
import * as mutations from '@/app/graphql/mutations'
import { GameState } from "@/app/API"

const client = generateClient()

const QUERY_LIST_PLAYER_GAMES = /* GraphQL */ `
query LIST_PLAYER_GAMES($nextToken: String, $limit: Int) {
    listGames(nextToken: $nextToken, limit: $limit) {
      nextToken
      items {
        id
        state
        players {
          items {
            id
            playerID
            teamSide
          }
        }
      }
    }
  }  
`

const checkIfDuplicatesExist = (arr: any[]): boolean => {
    return new Set(arr).size !== arr.length
}

const getDuplicates = (array: any[]): any[] => {
    return array.sort().filter((e, i, a) => a[i - 1] === e)
}

const setGameState = async (id: string, state: GameState) => {
    let updateResponse: any = await client.graphql({
        query: mutations.updateGame,
        variables: {
            input: {
                id,
                state,
            }
        },
    })

    let { errors } = updateResponse
    if (errors) {
        console.error(`Error setting game ID ${id} state to ${state}`, errors)
        throw errors
    }
}

const getGamesWithDuplicateStats = async (): Promise<any> => {
    let gamesWithDuplicateStats = 0
    let error

    const limit = 3000
    let nextToken
    console.log(`Querying for ${limit} games`)
    while (nextToken !== null && error === undefined) {
        let response: any = await client.graphql({
            query: QUERY_LIST_PLAYER_GAMES,
            variables: { nextToken, limit },
        })

        let { errors, data } = response
        if (errors) console.error('Error fetching games', errors)

        const games = data.listGames.items as { id: string, state: GameState, players: { items: { id: string, playerID: string, teamSide: string }[] } }[]
        console.log(`Checking ${games.length} games`)
        await Promise.all(games.map(async ({ id: gameId, state: originalState, players: { items } }) => {
            const duplicatedPlayerIDs = getDuplicates(items.map(({ playerID }) => playerID))
            if (duplicatedPlayerIDs.length) {
                gamesWithDuplicateStats++

                const duplicatedPlayersStats = items.filter(({ playerID }) => duplicatedPlayerIDs.includes(playerID))

                const teamSides = duplicatedPlayersStats.map(({ teamSide }) => teamSide)

                console.log('Duplicates exist in game, forcing it to re-import', {
                    gameId,
                    duplicatedPlayersStats,
                    teamSides,
                })

                await setGameState(gameId, GameState.FUT)
                await setGameState(gameId, originalState)
            }
        }))

        nextToken = data.listGames.nextToken
    }
    console.log(`Finished, found ${gamesWithDuplicateStats} games with duplicate stats and forced them to re-import`)
}

const CheckForDuplicateStatsButton = () => (
    <button
        onClick={getGamesWithDuplicateStats}
        className='bg-white rounded px-2 py-1 text-xs font-bold'
    >
        Check For Duplicate Stats
    </button>
)

export default CheckForDuplicateStatsButton