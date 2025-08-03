import React from 'react'

const WorkoutCard = ({ workouts }) => {
  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">🌍 Public Workouts</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {workouts.map((w) => (
          <div
            key={w.id}
            className="bg-white shadow-md rounded-2xl p-5 border border-gray-200 hover:shadow-lg transition duration-200 ease-in-out"
          >
            <div className="flex justify-between items-center mb-3">
              <p className="text-lg font-bold text-gray-800">{w.name}</p>
              <span className="text-sm text-blue-500">#User {w.userId}</span>
            </div>

            <div className="space-y-1 text-sm text-gray-600">
              <p><span className="font-medium">Sets:</span> {w.sets}</p>
              <p><span className="font-medium">Reps:</span> {w.reps}</p>
              <p><span className="font-medium">Weight:</span> {w.weight} Kg</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WorkoutCard
