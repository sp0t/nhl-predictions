'use client'

import { get } from "aws-amplify/api"
import React from "react"

const updateSeasons = async (): Promise<any> => {
    const request = get({
        apiName: 'dataImport',
        path: '/import/seasons'
    })
    const response = await request.response
    const { body } = await response.body.json() as { body: string }
    const { existing, inserted } = JSON.parse(body) as { existing: number, inserted: number }
    console.log('Update seasons result', { existing, inserted })
    alert(`Checked NHL API and found ${inserted} new seasons, ${existing} already imported`)
}

const UpdateSeasonsButton = ({ children }: { children: React.ReactNode }) => <button onClick={updateSeasons}>{children}</button>

export default UpdateSeasonsButton