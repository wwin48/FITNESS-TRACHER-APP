import React, { useEffect, useState } from 'react'
import { deleteWorkout, myListworkouts, searchFilterWorkout } from '../../api/workout'
import FormEditWorkout from './FormEditWorkout'
import MyWorkoutCard from './MyWorkoutCard'
import FormaddWorkout from './FormaddWorkout'

const MyWorkoutListCard = () => {
    const [workouts, setWorkouts] = useState([])
    const [search, setSearch] = useState('')
    const [editWorkout, setEditWorkout] = useState(null)

    useEffect(() => {
        fetchMyworkout()
    }, [])

    useEffect(() => {
        const fetchSearch = async () => {
            try {
                if (search.trim() === '') {
                    fetchMyworkout()
                    return
                }

                const res = await searchFilterWorkout({ search })
                setWorkouts(res.data.workouts)

            } catch (err) {
                console.log(err)
            }
        }

        fetchSearch()
    }, [search])

    const fetchMyworkout = async () => {
        try {
            const res = await myListworkouts()
            setWorkouts(res.data.listworkouts)
        } catch (err) {
            console.log(err)
        }
    }

    const removeWorkout = async (id) => {
        try {
            if (confirm("Do you want to delete?")) {
                await deleteWorkout(id)
                fetchMyworkout()
            }
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-2xl">
            <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">💪 My Workout Tracker</h1>

            {/* Search Input */}
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="🔍 Search workout..."
                    onChange={(e) => setSearch(e.target.value)}
                    value={search}
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                />
            </div>

            {/* Form */}
            <div className="mb-6">
                {editWorkout ? (
                    <FormEditWorkout
                        workout={editWorkout}
                        onCancel={() => setEditWorkout(null)}
                        onSuccess={() => {
                            fetchMyworkout()
                            setEditWorkout(null)
                        }}
                    />
                ) : (
                    <FormaddWorkout
                        onSuccess={() => {
                            fetchMyworkout()
                        }}
                    />
                )}
            </div>

            {/* Workout List */}
            {workouts.length === 0 ? (
                <div className="text-center text-gray-500 italic">There's no workout yet 💤</div>
            ) : (
                <ul className="space-y-4">
                    {workouts.map((workout, idx) => (
                        <MyWorkoutCard
                            key={idx}
                            workout={workout}
                            onClick={() => setEditWorkout(workout)}
                            onDelete={removeWorkout}
                        />
                    ))}
                </ul>
            )}
        </div>
    )
}

export default MyWorkoutListCard
