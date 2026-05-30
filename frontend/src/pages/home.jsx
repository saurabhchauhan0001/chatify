import React, { useState } from 'react'
import Sidebar from '../components/sidebar.jsx'
import Messagearea from '../components/messagearea.jsx'

function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  
  return (
    <div className='flex flex-col md:flex-row h-screen w-full'>
      <div className={`fixed inset-0 z-40 md:static md:z-auto ${sidebarOpen ? 'block' : 'hidden md:block'} md:w-[30%]`}>
        <Sidebar setSidebarOpen={setSidebarOpen} />
      </div>
      {sidebarOpen && <div className='fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden' onClick={() => setSidebarOpen(false)} />}
      <div className='flex-1 md:w-[70%]'>
        <Messagearea setSidebarOpen={setSidebarOpen} />
      </div>
    </div>
  )
}

export default Home
