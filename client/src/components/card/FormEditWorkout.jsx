import React, { useState, useEffect } from 'react'
import { updateWorkout } from '../../api/workout'

const FormEditWorkout = ({ workout, onCancel, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    sets: '',
    reps: '',
    weight: ''
  })

  useEffect(() => {
    if (workout) {
      setFormData({
        name: workout.name,
        sets: workout.sets,
        reps: workout.reps,
        weight: workout.weight,
      })
    }
  }, [workout])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        name: formData.name,
        sets: Number(formData.sets),
        reps: Number(formData.reps),
        weight: Number(formData.weight),
      }
      await updateWorkout(workout.id, payload)
      onSuccess()
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-6 bg-white shadow-md rounded-xl">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">✏️ Edit Workout</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Workout name"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="number"
          name="sets"
          value={formData.sets}
          onChange={handleChange}
          placeholder="Sets"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="number"
          name="reps"
          value={formData.reps}
          onChange={handleChange}
          placeholder="Reps"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="number"
          name="weight"
          value={formData.weight}
          onChange={handleChange}
          placeholder="Weight (Kg)"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-lg transition"
        >
          💾 Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium px-5 py-2 rounded-lg transition"
        >
          ❌ Cancel
        </button>
      </div>
    </form>
  )
}

export default FormEditWorkout
