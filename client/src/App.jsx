import { useEffect } from "react"
import AppRoutes from "./routes/AppRoutes"
import useAuthStore from "./store/authStore"

function App() {
  const { checkAuth, isLoading } = useAuthStore()

  useEffect(() => {
    checkAuth()
  }, [])

  if (isLoading) {
    return <div className='text-center mt-10'>Loading auth...</div>
  }

  return <AppRoutes />
}

export default App
