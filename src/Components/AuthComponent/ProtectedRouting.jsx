import React from 'react'
import isAuthorized from '../../utils/Auth'
import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRouting = () => {
  return (
    isAuthorized ? <Outlet/>:<Navigate to='/login' replace/>
  )
}

export default ProtectedRouting