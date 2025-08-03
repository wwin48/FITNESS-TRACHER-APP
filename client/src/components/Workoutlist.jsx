import React, { useEffect } from 'react'
import WorkoutCard from './card/workoutCard'
import useSearchStore from '../store/searchStore'

const Workoutlist = () => {
  const workouts = useSearchStore((state) => state.workouts)
  const loading = useSearchStore((state) => state.loading)
  const error = useSearchStore((state) => state.error)
  const fetchWorkouts = useSearchStore((state)=>state.fetchWorkouts)

  useEffect(()=>{
    fetchWorkouts()
  }, [])

  // แสดงผลตาม state จาก store เลย
  return (
    <div>
      {loading && <p className="text-center text-gray-500">Loading...</p>}
      {error && <p className="text-center text-red-500">Error: {error}</p>}
      {!loading && !error && workouts.length === 0 && (
        <p className="text-center text-gray-500">No workouts found.</p>
      )}
      <WorkoutCard workouts={workouts} />
    </div>
  )
}

export default Workoutlist
