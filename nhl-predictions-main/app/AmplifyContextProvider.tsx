'use client';

import { WithAuthenticatorProps, withAuthenticator } from '@aws-amplify/ui-react';
import config from '@/app/amplifyconfiguration.json';
import { Amplify } from 'aws-amplify';

Amplify.configure(config, {
    ssr: true
});

function AmplifyContextProvider({ children, signOut, user }: WithAuthenticatorProps & { children: React.ReactNode }) {
    return (
        <div>
            <div className='m-4 space-x-4'>
                <a
                    href="/"
                    className='bg-white py-2 px-4 rounded-md'>
                    Home
                </a>
                <a
                    href="/admin"
                    className='bg-white py-2 px-4 rounded-md'>
                    Admin
                </a>
                <a
                    onClick={signOut}
                    href="#"
                    className='bg-white py-2 px-4 rounded-md'>
                    Sign out
                </a>
            </div>
            <div>{children}</div>
        </div>
    );
}

export default withAuthenticator(AmplifyContextProvider, {
    hideSignUp: true,
    components: {
        Header: () => (
            <div className='flex place-content-center pb-4'>
                <span className='text-white text-2xl'>NHL Predictions</span>
            </div>
        )
    },
});