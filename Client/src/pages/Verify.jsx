import React, { useContext, useEffect } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios'
import { UserContext } from '../context/userContext'
import { toast } from 'react-toastify'
import {useNavigate} from 'react-router-dom'

const Verify = () => {

  axios.defaults.withCredentials = true;
  const inputRefs = React.useRef([])
  const {burl , loggedIn, userData, getUserData} =useContext(UserContext)
  const navigate = useNavigate();

  const handleInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus()
    }
  }

  const handleKeydown = (e, index) =>{
    if (e.key === 'Backspace' && e.target.value === '' && index > 0) {
      inputRefs.current[index - 1].focus()
    }
  }

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData('text');
    const pasteArray = paste.split('');
    pasteArray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char; 
      }
    }); 
  }

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault()
      const otpArray =inputRefs.current.map(e => e.value)
      const otp = otpArray.join('')

      const {data} = await axios.post(`${burl}/api/auth/verifye`, {otp})
      if (data.success) {
        toast.success(data.message)
        getUserData()
        navigate('/')
      } else {
        toast.success(data.message)
      }
    } catch (error) {
      toast.success(error.message)
    }
}

  useEffect(() => {
    loggedIn && userData && userData.isVerified && navigate('/')
  },[loggedIn, userData])

  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-300 to-gray-200'>
        <img onClick={() => navigate('/')} src={assets.logo} className=' cursor-pointer absolute left-5 sm:left-20 top-5 w-20 rounded-full' alt="" />
        <div className='bg-gradient-to-br from-gray-300 to-indigo-300 p-10 rounded-lg shadow-lg  sm:w-96 text-sm '>
          <form onSubmit={onSubmitHandler}>
              <h1 className='text-white text-2xl font-semibold text-center mb-4'>Email Verify OTP</h1>
              <p className='text-center mb-6 text-gray-500'>Enter the 6 digit code sent to your email</p>
              <div className='flex justify-between mb-8' onPaste={ e => handlePaste(e)}>
                {Array(6).fill(0).map((_, index) =>(
                  <input type="text" maxLength='1' key={index} required 
                  className='w-12 h-12 bg-[#b6dbf2] text-white text-center text-xl rounded-md outline-gray-400'
                  ref={e => inputRefs.current[index] = e}
                  onInput={ (e) => handleInput(e, index)}
                  onKeyDown={(e) => handleKeydown(e, index)}
                  />
                ))}
              </div>
              <button className='items-center w-full mt-4 cursor-pointer py-3 rounded-full font-semibold bg-gradient-to-br from-blue-300 to-gray-300 text-white shadow-md hover:translate-y-1 transition-all duration-300'>Verify</button>
          </form>
          
        </div>
    </div>
    // 123445
  )
}

export default Verify
