import React, { useContext } from 'react'
import { authContextData } from '../context/AuthContext'
import { Navigate } from 'react-router'

const ProtectedRoute = ({role ,children}) => {
    const {user} = useContext(authContextData)
    if(!user){
        return <Navigate to="/login" replace/>
    }
    if(role && user.role !==role){
        return <Navigate to="/" replace/>
    }
  return children
}

export default ProtectedRoute