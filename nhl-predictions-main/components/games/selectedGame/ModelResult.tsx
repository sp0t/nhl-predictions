'use client'

import { ModelResult } from '@/app/API'
import * as queries from '@/app/graphql/queries'
import * as subscriptions from '@/app/graphql/subscriptions'
import { generateClient, get, post } from 'aws-amplify/api'
import { useEffect, useState } from 'react'

const client = generateClient()

const getModelResults = async (gameID: string): Promise<ModelResult[]> => {
    let nextToken

    let modelResults: ModelResult[] = []
    while (nextToken !== null) {
        const { data, errors } = await client.graphql({
            query: queries.listModelResults,
            variables: {
                filter: {
                    gameID: {
                        eq: gameID,
                    },
                },
            },
        });
        if (errors) console.error('Error fetching games', errors)
        modelResults = [...modelResults, ...data.listModelResults.items as ModelResult[]]
        nextToken = data.listModelResults.nextToken
    }

    return modelResults
}

const createSubscription = (gameID: string, onCreated: Function) => client
    .graphql({
        query: subscriptions.onCreateModelResult,
        variables: {
            filter: {
                gameID: {
                    eq: gameID,
                },
            },
        },
    })
    .subscribe({
        next: ({ data: { onCreateModelResult } }) => onCreated(onCreateModelResult),
        error: (error) => console.error(error),
    })


const decimalToPercentage = (decimal: number) => (decimal * 100).toPrecision(4)

const predict = async (gameId: string) => {
    try {
        const restOperation = await get({
            apiName: 'predict',
            path: `/predict/game/${gameId}`,
        })
        const response = await restOperation.response
        const json = await response.body.json()
        console.log('Received prediction', json)
    } catch (error: any) {
        console.log('GET call failed: ', error)
    }
}

const ModelResult = ({ gameId }: { gameId: string }) => {
    const [modelResults, setModelResults] = useState<ModelResult[]>([])

    useEffect(() => {
        const loadData = async () => {
            setModelResults([])
            setModelResults(await getModelResults(gameId))
        }
        loadData()

        const onModelResultCreated = (newModelResult: ModelResult) => {
            setModelResults(oldResults => [...oldResults, newModelResult])
        }
        const subscription = createSubscription(gameId, onModelResultCreated)
        return () => subscription.unsubscribe()
    }, [gameId])

    return (
        <div className='flex flex-col'>
            <h1 className='text-xl'>Model Results</h1>
            <div>
                <table className='table-auto'>
                    <thead>
                        <tr>
                            <th className='p-2'>Time</th>
                            <th className='p-2'>Name</th>
                            <th className='p-2'>Away Prob</th>
                            <th className='p-2'>Home Prob</th>
                        </tr>
                    </thead>
                    <tbody>
                        {modelResults?.map(modelData => (
                            <tr key={modelData.id}>
                                <td className='p-2'>{new Date(modelData.createdAt).toLocaleTimeString()}</td>
                                <td className='p-2'>{modelData.modelName}</td>
                                <td className='p-2'>{decimalToPercentage(1 - modelData.homeTeamWinChance)}%</td>
                                <td className='p-2'>{decimalToPercentage(modelData.homeTeamWinChance)}%</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <button
                    className='rounded border-2 py-2 px-2 place-self-center'
                    onClick={() => predict(gameId)}
                >Make New Prediction</button>
            </div>
        </div>
    )
}

export default ModelResult