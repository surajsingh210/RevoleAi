import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { Menu, X } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import { SignIn, useUser } from '@clerk/clerk-react'

const Layout = () => {
  const navigate = useNavigate()
  const [sidebar, setSidebar] = useState(false)
  const { user } = useUser()

  return user ? (
    <div className='flex flex-col items-start justify-start h-screen'>
      {/* Navbar */}
      <nav className='w-full px-8 min-h-14 flex items-center justify-between border-b border-gray-200'>
        {/* Logo1 on the left */}
        <img
          src={assets.logo}
          alt='Logo'
          className='cursor-pointer w-32 sm:w-44'
          onClick={() => navigate('/')}
        />

        {/* Menu toggle for small screens */}
        {sidebar ? (
          <X
            className='w-6 h-6 text-gray-600 sm:hidden cursor-pointer'
            onClick={() => setSidebar(false)}
          />
        ) : (
          <Menu
            className='w-6 h-6 text-gray-600 sm:hidden cursor-pointer'
            onClick={() => setSidebar(true)}
          />
        )}
      </nav>

      {/* Main content */}
      <div className='flex-1 w-full flex h-[calc(100vh-64px)]'>
        <Sidebar sidebar={sidebar} setSidebar={setSidebar} />

        <div className='flex-1 bg-[#F5F6FB]'>
          <Outlet />
        </div>
      </div>
    </div>
  ) : (
    <div className='flex items-center justify-center h-screen'>
      <SignIn />
    </div>
  )
}

export default Layout
