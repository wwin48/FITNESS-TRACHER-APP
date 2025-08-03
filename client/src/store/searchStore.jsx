import { create } from 'zustand'
import { searchFilterAllWorkout, workoutList } from '../api/workout'

const useSearchStore = create((set) => ({
    searchWorkout: '',
    workouts: [],
    isLoading: false,
    error: null,

    fetchWorkouts: async () => {
        set({ isLoading: true, error: null })
        try {
            const res = await workoutList()
            set({ workouts: res.data.listworkouts })
        } catch (err) {
            console.log(err)
            set({ error: err.message || 'Failed to search', loading: false })
        }
    },

    setSearchFilter: (e) => set({ searchWorkout: e }),

    searchFilter: async (data) => {
        set({ isLoading: true, error: null })
        try {
            const res = await searchFilterAllWorkout({ search: data })
            set({ workouts: res.data.workouts, isLoading: false })
        } catch (err) {
            console.log(err)
            set({ error: err.message || 'Failed to search', loading: false })
        }
    },

    clearWorkouts: () => set({ workouts: [] })
}))

export default useSearchStore
