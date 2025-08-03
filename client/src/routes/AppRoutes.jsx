import React, { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../components/auth/Login'
import Register from '../components/auth/Register'
import useAuthStore from '../store/authStore'
import PrivateRoute from './PrivateRoute'
import MyWorkouts from '../components/MyWorkouts'

const AppRoutes = () => {
  const { checkAuth } = useAuthStore()

  useEffect(() => {
    checkAuth()
  }, [])

  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/myworkouts' element={
        <PrivateRoute>
          <MyWorkouts />
        </PrivateRoute>
      } />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
    </Routes>
  )
}

export default AppRoutes