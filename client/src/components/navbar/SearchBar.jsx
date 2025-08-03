import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import useSearchStore from '../../store/searchStore'
import useAuthStore from '../../store/authStore'

const SearchBar = () => {
  const setSearchFilter = useSearchStore((state) => state.setSearchFilter)
  const searchWorkout = useSearchStore((state) => state.searchWorkout)
  const searchFilter = useSearchStore((state) => state.searchFilter)
  const user = useAuthStore((state) => state.user)

  useEffect(() => {
    const delay = setTimeout(() => {
      if (searchWorkout.trim() !== '') {
        searchFilter(searchWorkout)
      }
    }, 1000)

    if (searchWorkout === '') {
      useSearchStore.getState().fetchWorkouts()
    }

    return () => clearTimeout(delay)
  }, [searchWorkout, searchFilter])

  return (
    <div className="flex items-center gap-3 w-full max-w-md">
      {/* Link Button */}
      <Link
        to="/myworkouts"
        className="whitespace-nowrap px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition duration-300 shadow"
      >
        My Workouts
      </Link>

      {/* Search Input */}
      {
        user
          ? <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search workouts..."
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full py-2 pl-4 pr-10 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <div className="absolute inset-y-0 right-3 flex items-center text-gray-400 pointer-events-none">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103 10.5a7.5 7.5 0 0013.15 6.15z" />
              </svg>
            </div>
          </div>
          : null
      }
    </div>
  )
}

export default SearchBar
