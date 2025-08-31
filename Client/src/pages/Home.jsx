import React from 'react'
import Navbar from '../component/Navbar'
import Header from '../component/Header'

const Home = () => {
  return (
    <div className="relative min-h-screen">
  
      <div className="absolute inset-0 bg-[url('/src/assets/bg.avif')] bg-cover  bg-center opacity-60 z-0"></div>
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen">
        <Navbar />
        <Header />
      </div>
    </div>
  )
}

export default Home

