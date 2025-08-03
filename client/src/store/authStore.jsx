import { jwtDecode } from 'jwt-decode'
import { create } from 'zustand'

const useAuthStore = create((set) => ({
    user: null,
    isLoading: true,

    logined: (token) => {
        const decode = jwtDecode(token)
        localStorage.setItem('token', token)
        set({ user: { email: decode.email } })
    },

    logout: () => {
        localStorage.removeItem('token')
        set({ user: null })
    },

    checkAuth: () => {
        const token = localStorage.getItem('token')
        if (token) {
            try {
                const decoded = jwtDecode(token)
                set({ user: { email: decoded.email }, isLoading: false })
            } catch (err) {
                console.log(err)
                localStorage.removeItem('token')
                set({ user: null, isLoading: false })
            }
        } else {
            set({ isLoading: false })
        }
    }

}))

export default useAuthStore
