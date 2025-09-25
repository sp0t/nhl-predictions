'use client'

import { Season as SeasonType, Team as TeamType } from '@/app/API'
import { generateClient } from 'aws-amplify/api'
import * as queries from '@/app/graphql/queries'
import { useQueryState } from "nuqs"
import { useEffect, useState } from 'react'
import TeamComponent from './teams/Team'
import CreateModelFilesButton from './CreateModelFilesButton'

const client = generateClient()

const getTeams = async (): Promise<TeamType[]> => {
    const { data, errors } = await client.graphql({
        query: queries.listTeams,
    })
    if (errors) console.error('Error fetching games', errors)

    return data.listTeams.items as TeamType[]
}

const Season = ({ season }: { season: SeasonType }) => {
    const [selectedSeasonId, setSelectedSeasonId] = useQueryState('selectedSeason')
    const isSelected = selectedSeasonId === season.id
    const [teams, setTeams] = useState<TeamType[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [importingTeamId, setImportingTeamId] = useState<string | undefined>(undefined)

    useEffect(() => {
        setImportingTeamId(undefined)
        const loadData = async () => {
            setTeams([])
            setLoading(true)
            setTeams(await getTeams())
            setLoading(false)
        }
        loadData()
    }, [season])

    const startImport = () => {
        console.log('Starting import for team', teams.at(0))
        setImportingTeamId(teams.at(0)?.id)
    }

    const stopImport = () => {
        console.log('Stopping import')
        setImportingTeamId(undefined)
    }

    const handleTeamFinishedImporting = () => {
        const currentImportingTeam = teams.find(team => team.id === importingTeamId)!
        const currentImportingTeamIndex = teams.indexOf(currentImportingTeam)
        const nextTeamToImport = teams.at(currentImportingTeamIndex + 1)
        console.log(`Next team to import`, nextTeamToImport)
        setImportingTeamId(nextTeamToImport?.id)
    }

    return (
        <div className='rounded bg-gray-100 px-4 py-4 flex flex-col my-2'>
            <div>
                <p onClick={() => isSelected ? setSelectedSeasonId(null) : setSelectedSeasonId(season.id)}>{season.nhlID}</p>
            </div>
            {isSelected && (
                <div className='mt-4 space-y-4 flex flex-col items-start'>
                    <div className='flex space-x-3'>
                        {importingTeamId ? (
                            <button
                                onClick={stopImport}
                                className='bg-orange-500 rounded px-4 py-2 text-xs font-bold'
                            >Stop Importing</button>
                        ) : (
                            <button
                                onClick={startImport}
                                className='bg-white rounded px-4 py-2 text-xs font-bold'
                            >Start Importing</button>
                        )}
                        <CreateModelFilesButton seasonId={selectedSeasonId} />
                    </div>
                    <div className='my-1 py-2 px-5 bg-white rounded'>
                        {loading ? <div>Loading...</div> : (
                            <div className='divide-y'>
                                {teams.map(team => (
                                    <TeamComponent
                                        key={team.id}
                                        team={team}
                                        season={season}
                                        importing={importingTeamId === team.id}
                                        onImportFinish={handleTeamFinishedImporting}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )
            }
        </div >
    )
}

export default Season