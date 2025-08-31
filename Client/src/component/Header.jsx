import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { UserContext } from '../context/userContext'

const Header = () => {

  const {userData} = useContext(UserContext)

  return (
    <div className='flex flex-col items-center mt-10 px-4 text-center'>
      <img src={assets.header} className='w-36 h-30 rounded-full' alt="" />
      <h1 className='flex items-center gap-2 text-xl sm:text-3xl font-medium mb-2'>Hey { userData ? userData.name : "Developer"}
         <img className='w-10 aspect-square' src={assets.hand_wave} alt="" />
      </h1>
      <h2 className='text-3xl sm: text-5xl font-semibold mb-6'>Welcome to My App</h2>
      <p className='mb-8 max-w-md'>Let's start  with a quick product and we will have you up and running into time!</p>
      <button className='cursor-pointer border border-gray-500 rounded-full px-8 py-2.5 text-gray-800 hover:bg-gray-100 transition-all'>Get Started</button>
    </div>
  )
}

export default Header
