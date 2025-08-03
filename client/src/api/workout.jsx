import api from "./axios"

export const workoutList = async () => {
    return await api.get('workouts')
}

export const myListworkouts = async () => {
    return await api.get('myworkout')
}

export const addWorkout = async (data) => {
    return await api.post('workout', data)
}

export const deleteWorkout = async (id) => {
    return await api.delete(`workout/${id}`)
}

export const updateWorkout = async (id, data) => {
    return await api.put(`workout/${id}`, data)
}

export const searchFilterWorkout = async (params) => {
    return await api.get('workouts/search', {params})
}

export const searchFilterAllWorkout = async (params) => {
    return await api.get('workouts/searchall', {params})
}
