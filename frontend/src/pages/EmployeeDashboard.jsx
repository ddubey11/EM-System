import React from 'react'
import { useAuth } from '../context/authContext';

const employeeDashboard = () => {
      const {user} = useAuth()
  return (
    <div>employeeDashboard (user.name)</div>
  )
}

export default employeeDashboard;