import React from 'react'

const MyWorkoutCard = ({ workout, onDelete, onClick }) => {
    return (
        <li className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            {/* ข้อมูลฝั่งซ้าย */}
            <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800 mb-1">{workout.name}</h3>
                <p className="text-sm text-gray-500">Sets: {workout.sets} | Reps: {workout.reps}</p>
                <p className="text-sm text-gray-500">Weight: {workout.weight} Kg</p>
            </div>

            {/* ปุ่มฝั่งขวา */}
            <div className="flex gap-3">
                <button
                    onClick={onClick}
                    className="px-3 py-1 text-sm font-medium text-yellow-700 bg-yellow-100 hover:bg-yellow-200 rounded-lg transition"
                >
                    ✏️ Edit
                </button>
                <button
                    onClick={() => onDelete(workout.id)}
                    className="px-3 py-1 text-sm font-medium text-red-700 bg-red-100 hover:bg-red-200 rounded-lg transition"
                >
                    🗑️ Delete
                </button>
            </div>
        </li>
    )
}

export default MyWorkoutCard
