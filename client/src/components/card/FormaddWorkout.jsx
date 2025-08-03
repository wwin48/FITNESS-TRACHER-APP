import React, { useState } from 'react'
import { addWorkout } from '../../api/workout'

const FormaddWorkout = ({ onSuccess }) => {
  const [formAdd, setFormAdd] = useState({
    name: '',
    sets: '',
    reps: '',
    weight: '',
  })

  const handlechange = (e) => {
    setFormAdd({
      ...formAdd,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        name: formAdd.name,
        sets: Number(formAdd.sets),
        reps: Number(formAdd.reps),
        weight: Number(formAdd.weight),
      }
      const res = await addWorkout(payload)
      onSuccess()
      setFormAdd({ name: '', sets: '', reps: '', weight: '' }) // reset form after success
      console.log(res)
    } catch (err) {
      console.log(err)
    }
  }

  const handleCancel = () => {
    setFormAdd({
      name: '',
      sets: '',
      reps: '',
      weight: '',
    })
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-6 bg-white shadow-md rounded-xl">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">➕ Add New Workout</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          name="name"
          onChange={handlechange}
          value={formAdd.name}
          placeholder="Workout name"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="number"
          name="sets"
          onChange={handlechange}
          value={formAdd.sets}
          placeholder="Sets"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="number"
          name="reps"
          onChange={handlechange}
          value={formAdd.reps}
          placeholder="Reps"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="number"
          name="weight"
          onChange={handlechange}
          value={formAdd.weight}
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
          onClick={handleCancel}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium px-5 py-2 rounded-lg transition"
        >
          ❌ Cancel
        </button>
      </div>
    </form>
  )
}

export default FormaddWorkout
