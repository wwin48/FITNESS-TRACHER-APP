import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useAuthStore from '../../store/authStore'

const User = () => {
  const navigate = useNavigate()
  const { user, logout, checkAuth } = useAuthStore()

  useEffect(() => {
    checkAuth()
  }, [])

  const handleLogout = () => {
    setTimeout(() => {
      logout()
      navigate("/")
    }, 500)
  }

  return (
    <div className="flex items-center gap-4">
      {user ? (
        <>
          <span className="text-gray-700 flex items-center px-3">
            👤 <p className="text-sm">{user.email}</p>
          </span>
          <button onClick={handleLogout} className="text-red-500 hover:underline">
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login" className="text-indigo-600 hover:underline">Login</Link>
          <Link to="/register" className="text-indigo-600 hover:underline">Register</Link>
        </>
      )}
    </div>
  )
}

export default User
