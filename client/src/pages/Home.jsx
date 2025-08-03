import React from 'react'
import WorkoutList from './WorkoutList'
import Mainnav from '../components/navbar/mainnav'

const Home = () => {
  return (
    <div>
        <Mainnav />
        <WorkoutList />
    </div>
  )
}

export default Home