import React from 'react'
import { Outlet, useLocation } from 'react-router'
import NaveBar from '../Components/NaveBar'

const Mainlayout = () => {
  const location = useLocation()

  const hideNavbar = location.pathname === "/login" || location.pathname === "/register"

  return (
    <div>
      {!hideNavbar && <NaveBar />}
      <Outlet />
    </div>
  )
}

export default Mainlayout