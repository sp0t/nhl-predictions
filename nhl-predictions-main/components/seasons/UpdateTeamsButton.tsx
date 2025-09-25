'use client'

import { get } from "aws-amplify/api"
import React from "react"

const updateTeams = async (): Promise<any> => {
    const request = get({
        apiName: 'dataImport',
        path: '/import/teams'
    })
    const response = await request.response
    const { body } = await response.body.json() as { body: string }
    const { existing, inserted, updated } = JSON.parse(body) as { existing: number, inserted: number, updated: number }
    console.log('Update teams result', { existing, inserted, updated })
    alert(`Checked NHL API and found ${inserted} new teams, ${existing} already imported and ${updated} were updated`)
}

const UpdateTeamsButton = ({ children }: { children: React.ReactNode }) => <button onClick={updateTeams}>{children}</button>

export default UpdateTeamsButton