'use client'

import { get } from "aws-amplify/api"
import React from "react"
import { generateClient } from 'aws-amplify/api'

const client = generateClient()

const QUERY_GET_SEASON_GAMES = /* GraphQL */ `
query GET_SEASON_GAMES($id: ID!, $nextToken: String) {
    getSeason(id: $id) {
      games(nextToken: $nextToken, limit: 10) {
        items {
          id
        }
        nextToken
      }
    }
  }
`

const createModelFiles = async (seasonId: string): Promise<any> => {
    let modelFilesCreated = 0
    let error

    let nextToken
    while (nextToken !== null && error === undefined) {
        let response: any = await client.graphql({
            query: QUERY_GET_SEASON_GAMES,
            variables: {
                id: seasonId,
                nextToken,
            },
        })
        let { errors, data } = response
        if (errors) console.error('Error fetching games', errors)

        const gameIds = data.getSeason.games.items.map(({ id }: { id: string }) => id) as string[]
        nextToken = data.getSeason.games.nextToken

        await Promise.all(gameIds.map(async (gameId) => {
            const request = get({
                apiName: 'modelApi',
                path: `/data/game/${gameId}`
            })
            try {
                response = await request.response
                const json = await response.body.json() as { meta: any, game: any }
                if (json.meta.fileKey) {
                    modelFilesCreated++
                    console.log('Created model file', { gameId, json })
                } else {
                    console.log('No file created', { gameId, json })
                }
            } catch (error) {
                error = error
                console.error('Failed to create model file for game', { gameId, error })
                throw error
            }
        }))
    }

    alert(`Successfully created ${modelFilesCreated} model files in S3`)
}

const CreateModelFilesButton = ({ seasonId }: { seasonId: string }) => (
    <button
        onClick={() => createModelFiles(seasonId)}
        className='bg-white rounded px-4 py-2 text-xs font-bold'
    >
        Create Missing Model Files
    </button>
)

export default CreateModelFilesButton