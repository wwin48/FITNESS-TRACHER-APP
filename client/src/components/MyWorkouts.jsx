import React from 'react'
import { Link } from 'react-router-dom'
import MyWorkoutListCard from './card/MyWorkoutListCard'

const MyWorkouts = () => {
    return (
        <div className="p-4">
            <Link
                to="/"
                className="inline-block mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                ⬅ Back to Home
            </Link>

            <MyWorkoutListCard />
        </div>
    )
}

export default MyWorkouts
