import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { UserContext } from '../context/userContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Reset = () => {

  const {burl} = useContext(UserContext)
  axios.defaults.withCredentials = true
  const navigate = useNavigate();
  const inputRefs = React.useRef([])
  const [email, setEmail] = useState('')
  const [ newPassword, setNewPassword] = useState('')
  const [show, setShow] = useState(true)
  const [sent, setSent] = useState('')
  const [otp, setOtp] = useState(0)
  const [submitted, setSubmitted] = useState(false)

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


  const onSubmitEmail = async (e) => {
    e.preventDefault()
    try {
      const {data} = await axios.post(burl + '/api/auth/sendrotp',{email})
      if (data.success) {
        toast.success(data.message)
        setSent(true)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }

  }
  
  const onSubmitOtp = async (e) =>{
    e.preventDefault()
    const otpArr = inputRefs.current.map(e => e.value)
    setOtp(otpArr.join(''))
    setSubmitted(true)
  }
  const onSubmitPass = async (e) =>{
    e.preventDefault()
    try {
      const {data} = await axios.post(burl + '/api/auth/reset',{email,newPassword,otp})
      data.success ? toast.success(data.message) : toast.error(data.message)
      data.success && navigate('/')
      
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
        <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-300 to-gray-200'>
            <img onClick={() => navigate('/')} src={assets.logo} className=' cursor-pointer absolute left-5 sm:left-20 top-5 w-20 rounded-full' alt="" />
            {!sent && 
            <div className='bg-gradient-to-br from-gray-300 to-indigo-300 p-10 rounded-lg shadow-lg  sm:w-96 text-sm '>
          <form onSubmit={onSubmitEmail}>
              <h1 className='text-white text-2xl font-semibold text-center mb-4'>Reset Password </h1>
              <p className='text-center mb-6 text-gray-500'>Enter  your email ID</p>
              <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 text-gray-500  border border-gray-400 border-2 rounded-full cursor-pointer'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                </svg>

                  <input
                  onChange={e => setEmail(e.target.value)}
                  value={email}
                  className='bg-transparent outline-none'
                  placeholder='Emial Id'
                  required
                  type="text" />
              </div>
              <button className='items-center w-full mt-4 cursor-pointer py-3 rounded-full font-semibold bg-gradient-to-br from-blue-300 to-gray-300 text-white shadow-md hover:translate-y-1 transition-all duration-300'>Enter</button>
          </form>
          
        </div>
}

        {/* reset form */}
        {sent && !submitted && 
        <div className='bg-gradient-to-br from-gray-300 to-indigo-300 p-10 rounded-lg shadow-lg  sm:w-96 text-sm '>
          <form onSubmit={onSubmitOtp} >
              <h1 className='text-white text-2xl font-semibold text-center mb-4'>Email Reset OTP</h1>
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
              <button className='items-center w-full mt-4 cursor-pointer py-3 rounded-full font-semibold bg-gradient-to-br from-blue-300 to-gray-300 text-white shadow-md hover:translate-y-1 transition-all duration-300'>Submit</button>
          </form>
        </div>
}

        {/* new password form */}
        {sent && submitted && 
        <div className='bg-gradient-to-br from-gray-300 to-indigo-300 p-10 rounded-lg shadow-lg  sm:w-96 text-sm '>
          <form onSubmit={ onSubmitPass}>
              <h1 className='text-white text-2xl font-semibold text-center mb-4'>New Password </h1>
              <p className='text-center mb-6 text-gray-500'>Enter New Password</p>
              <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 text-gray-500  border border-gray-400 border-2 rounded-full cursor-pointer'>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                  </svg>
                  <input
                  onChange={e => setNewPassword(e.target.value)}
                  value={newPassword}
                  className='bg-transparent outline-none'
                  placeholder='New Password'
                  required
                  type={`${show ? 'password' : 'text'}`}/>
                  {
                    show ? (
                      <div  onClick={() => setShow(!show)} className='cursor-pointer'>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                      </svg>
                      </div>
                      
                    ) :
                    (
                      <div className='cursor-pointer' onClick={() => setShow(!show)}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                        </svg>
                      </div>
                    ) 
                  }
              </div>
              <button className='items-center w-full mt-4 cursor-pointer py-3 rounded-full font-semibold bg-gradient-to-br from-blue-300 to-gray-300 text-white shadow-md hover:translate-y-1 transition-all duration-300'>Enter</button>
          </form>
          
        </div>
}

       </div>   
  )
}

export default Reset
