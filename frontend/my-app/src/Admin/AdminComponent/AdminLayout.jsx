import React from 'react'
import Adminsidebar from '../Adminsidebar'
import { Outlet } from 'react-router-dom'

function AdminLayout() {
  return (
    <div className='flex w-full h-screen' >
      <Adminsidebar/>
      <main className='flex h-full'>
        <Outlet/>
      </main>
    </div>
  )
}

export default AdminLayout
