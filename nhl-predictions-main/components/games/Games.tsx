'use client'

import { parseAsIsoDateTime, useQueryState } from 'nuqs';
import GameList from './GameList';

const getTodaysDate = () => {
    const date = new Date()
    date.setHours(0, 0, 0, 0)
    return date
}
const Games = () => {
    const [date, setDate] = useQueryState(
        'date',
        parseAsIsoDateTime.withDefault(getTodaysDate())
    )

    const minusDay = () => {
        const newDate = new Date(date.getTime())
        newDate.setDate(newDate.getDate() - 1)
        setDate(newDate)
    }

    const plusDay = () => {
        const newDate = new Date(date.getTime())
        newDate.setDate(newDate.getDate() + 1)
        setDate(newDate)
    }

    return (
        <div className='space-y-2'>
            <h1 className='text-xl'>Games</h1>
            <button onClick={minusDay}>-</button> {date.toDateString()} <button onClick={plusDay}>+</button>
            <GameList date={date} />
        </div>
    );
}

export default Games;