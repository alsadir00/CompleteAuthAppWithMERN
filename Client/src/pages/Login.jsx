import React, { useContext, useEffect, useState } from 'react'
import {useNavigate} from 'react-router-dom'
import {assets} from '../assets/assets'
import { UserContext } from '../context/userContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {
  const {burl,loggedIn,getUserData, setLoggedIn} = useContext(UserContext);

  const navigate = useNavigate()
  const [state, setState] = useState('Sign Up')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(true)
  const [loading, setLoading] = useState(false);


  const handleSubmit = async (e) =>{
    e.preventDefault()
    setLoading(true);

      try {
  
        axios.defaults.withCredentials = true;

        if (state === "Login") {
          const {data} = await axios.post(`${burl}/api/auth/login` , {email, password})
          if (data.success) {
            setLoggedIn(true);
            getUserData()
            navigate('/')
            toast.success(`Logged in successfully!`)
          }else{
            toast.error(data.message)
          }
        } else {
          const {data} = await axios.post(`${burl}/api/auth/register` , {name, email, password})
          if (data.success) {
            setLoggedIn(true);
            getUserData();
            navigate('/')
            toast.success(`${name} Signed Up successfully!`)
          }else{
            toast.error(data.message)
          }
        }
      } catch (error) {
        console.log(error);
        toast.error(error.message)
      } finally {
        setLoading(false);
      }
  }

  // const handleGoogleLogin = () => {
  //   window.location.href = 'http://localhost:4000/api/auth/google';
  // };



  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-300 to-gray-200'>
      <img onClick={() => navigate('/')} src={assets.logo} className=' cursor-pointer absolute left-5 sm:left-20 top-5 w-20 rounded-full' alt="" />
      <div className='bg-gradient-to-br from-gray-300 to-indigo-300 p-10 rounded-lg shadow-lg  sm:w-96 text-sm '>
        <h2 className='text-3xl font-semibold text-white text-center mb-3'>
          {state === 'Login' ? "Login" : "Create Account"}
        </h2>
        <p className='text-center text-gray-400 font-semibold text-sm mb-6'>
          {state === 'Login' ? "Login to Your Account" : "Create Your Account"}
        </p>
        <form>
          {
            state === "Sign Up" && (
              <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 text-gray-500 rounded-sm border-b border-b-gray-800'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                </svg>
                <input
                onChange={e => setName(e.target.value)}
                value={name}
                className='bg-transparent outline-none'
                placeholder='Full Name'
                type="text" />
              </div>
            )
          }
               <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 text-gray-500 rounded-sm border-b border-b-gray-800'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                </svg>

                  <input
                  onChange={e => setEmail(e.target.value)}
                  value={email}
                  className='bg-transparent outline-none'
                  placeholder='Email ID'
                  type="text" />
              </div>
              <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 text-gray-500 rounded-sm border-b border-b-gray-800'>
                  
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                  </svg>

                  <input
                  onChange={e => setPassword(e.target.value)}
                  value={password}
                  className='bg-transparent outline-none'
                  placeholder='Password'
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

        </form> 
        <p className='text-blue-500 cursor-pointer hover:underline' onClick={() => navigate('/reset')}>Forgot Password ?</p>
        <button  disabled={loading}  type="submit" onClick={handleSubmit} className='items-center w-full mt-4 cursor-pointer py-3 rounded-full font-semibold bg-gradient-to-br from-blue-300 to-gray-300 text-white shadow-md hover:translate-y-1 transition-all duration-300'>{loading ? "Please wait..." : state === "Login" ? "Login" : "Create"}</button>
        {/* <button onClick={handleGoogleLogin}  className='items-center w-full mt-4 cursor-pointer py-3 rounded-full font-semibold bg-gradient-to-br from-blue-300 to-gray-300 text-white shadow-md hover:translate-y-1 transition-all duration-300'>{state === "Login" ? "Sign In With Google" : "Sign UP With Google"}</button> */}
        <p className='mt-5 text-gray-500 flex justify-between'>{state === 'Login' ? "Don't Have an account? " : "Have an account?  "}{'     '}
          <span onClick={() => state === "Login" ? setState("Sign Up") : setState("Login") } className='text-blue-500 cursor-pointer hover:underline'>{state === 'Login' ? "Sign Up Here" : "Login Here"}</span>
        </p>
      </div>
    </div>
  )
}

export default Login
