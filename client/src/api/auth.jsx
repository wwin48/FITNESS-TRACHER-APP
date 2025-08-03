import api from "./axios"

export const login = async (formdata) => {
    return await api.post('login', formdata)
}

export const register = async (formdata) => {
    return await api.post('register', formdata)
}
