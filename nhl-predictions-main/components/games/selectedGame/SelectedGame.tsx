import { get } from 'aws-amplify/api'
import { useState } from 'react'
import { GameWithTeams } from '../GameList'
import ModelResult from './ModelResult'

const updateGame = async (gameID: string): Promise<any> => {
    try {
        const restOperation = get({
            apiName: 'dataImport',
            path: `/update/games/${gameID}`
        })
        const response = await restOperation.response
        const json = await response.body.json()
        console.log('Game updated', json)
        return json
    } catch (error: any) {
        console.log('GET call failed: ', error)
    }
}

const getModelData = async (gameID: string): Promise<any> => {
    try {
        const restOperation = get({
            apiName: 'modelApi',
            path: `/data/game/${gameID}?force=true`
        })
        const response = await restOperation.response
        const json = await response.body.json()
        console.log('Received model data', json)
        return json
    } catch (error: any) {
        console.log('GET call failed: ', error)
    }
}

const SelectedGame = ({ game }: { game: GameWithTeams }) => {
    const { state, awayScore, homeScore, startTime } = game

    const [modelData, setModelData] = useState<any[] | null>(null)

    const loadModelData = async (gameId: string) => {
        const { playerRows } = await getModelData(gameId)
        const parsedRows = playerRows
        if (!parsedRows?.length) {
            return null
        }
        setModelData(
            parsedRows
                .sort((a: any, b: any) => a.is_goaltender - b.is_goaltender)
                .sort((a: any, b: any) => b.plays_for_home_team - a.plays_for_home_team)
                .map((row: any) => {
                    Object.keys(row).map(dataKey => {
                        if (dataKey.startsWith('current_game')) {
                            delete row[dataKey]
                        }
                    })
                    return row
                })
        )
    }

    const firstStat = modelData?.at(0)
    const tableRows = firstStat ? Object.keys(firstStat).filter(statName => !['player_id', 'plays_for_home_team', 'is_goaltender'].includes(statName)) as Array<string> : []

    const handleUpdateGameStatePress = async () => {
        const { result: { updated } } = await updateGame(game.id)
        if (updated) {
            alert('Game has been updated, please refresh the page to see changes')
        }
    }

    return (
        <div className="pt-5 space-y-4 overflow-x">
            <div>
                <p>State: {state}</p>
                <p>Score: {awayScore} - {homeScore}</p>
                <p>Your time: {new Date(startTime).toLocaleString()}</p>
            </div>
            <div className='space-x-4'>
                <a
                    target='_blank'
                    href={`https://www.naturalstattrick.com/game.php?season=${game.season.nhlID}&game=${game.nhlID.toString().substring(5)}&view=limited`}
                    className='border-2 rounded-md px-2.5 py-1.5'
                >Check Scraping Website</a>
                <button
                    onClick={handleUpdateGameStatePress}
                    className='border-2 rounded-md px-2.5 py-1.5'
                >Update Game State</button>
            </div>
            <div>
                <ModelResult gameId={game.id} />
            </div>
            <div>
                {modelData ? (
                    <button
                        onClick={() => setModelData(null)}
                        className='border-2 rounded-md px-2.5 py-1.5'
                    >Hide Model Data</button>) : (
                    <button
                        onClick={() => loadModelData(game.id)}
                        className={`border-2 rounded-md px-2.5 py-1.5`}
                    >Show Model Data</button>
                )}
                {modelData && (
                    <div className='overflow-scroll w-full'>
                        <table className='table-auto'>
                            <thead>
                                <tr>
                                    <th className='border-2'>Player</th>
                                    <th className='border-2'>Team</th>
                                    <th className='border-2'>Position</th>
                                    {tableRows.map(key => <th key={key} className='border-2'>{key}</th>)}
                                </tr>
                            </thead>
                            <tbody>
                                {modelData.map(dataRow => {
                                    const { player_id, plays_for_home_team, is_goaltender, ...rest } = dataRow
                                    return (
                                        <tr key={player_id}>
                                            <td className='border-2'>
                                                {player_id}
                                            </td>
                                            <td className='border-2'>
                                                {plays_for_home_team ? 'Home' : 'Away'}
                                            </td>
                                            <td className='border-2'>
                                                {is_goaltender ? 'Goaltender' : 'Skater'}
                                            </td>
                                            {Object.entries(rest!)
                                                .map(([statName, statValue]: any[]) => (
                                                    <td key={statName} className='border-2'>
                                                        {<span>{statValue}</span>}
                                                    </td>
                                                ))
                                            }
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    )
}

export default SelectedGame