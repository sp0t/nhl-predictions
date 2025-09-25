import { Team } from '@/app/API';
import * as queries from '@/app/graphql/queries';
import { generateServerClientUsingCookies } from '@aws-amplify/adapter-nextjs/api';

import config from '@/app/amplifyconfiguration.json';
import { cookies } from 'next/headers';

const cookiesClient = generateServerClientUsingCookies({
    config,
    cookies
});

async function getTeams(): Promise<any> {
    'use server';
    const { data, errors } = await cookiesClient.graphql({
        query: queries.listTeams
    });
    console.log({ data, errors })
    if (errors) console.error('Error fetching teams', errors)

    const teams = data.listTeams.items;
    return teams
}

const Teams = async () => {
    const teams = await getTeams()
    return (
        <div className='space-y-2'>
            <h1 className='text-xl'>Teams</h1>
            {(!teams || teams.length === 0) && (
                <div>
                    <p>No teams, please add one.</p>
                </div>
            )}
            <div className='flex flex-wrap'>
                {teams.map((team: Team) => {
                    return <div key={team.id} className='mr-2'>{team.abbrev}</div>;
                })}
            </div>
        </div>
    );
}

export default Teams;