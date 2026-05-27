import React from 'react'
import Sidebar from '../components/sidebar.jsx'
import Messagearea from '../components/messagearea.jsx'

function Home() {
  return (
    <div className='flex h-screen w-full'>
      <Sidebar/>
      <Messagearea/>
    </div>
  )
}

export default Home
