import React, { useContext } from 'react'
import {assets} from '../assets/assets'
import {useNavigate } from 'react-router-dom'
import { UserContext } from '../context/userContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Navbar = () => {
  const navigate = useNavigate();
  const {setLoggedIn,userData, burl,setUserData, loggedIn} = useContext(UserContext)

 const sendVotp = async () => {
  try {
    axios.defaults.withCredentials = true
    const {data} = await axios.post(`${burl}/api/auth/sendvotp`)
    if (data.success) {
      navigate('/verify')
      toast.success(data.message)
    }else{
      toast.error(data.message)
    }
  } catch (error) {
    console.log(error);  
  }
 }

  const logout =async () =>{
    try {
        axios.defaults.withCredentials = true;
        const {data} = await axios.post(`${burl}/api/auth/logout` ,{})
        if (data.success) {
          setLoggedIn(false);
          setUserData(false)
          navigate('/')
        }else{
          toast.error(data.message)
        }
    } catch (error) {
      console.log(error);   
    }
  }


  return (
    <div className='w-full flex justify-between items-center p-4 sm:p-6 sm:px-10 absolute top-0'>
      <img onClick={() => navigate('/')} src={assets.logo} className='w-20 cursor-pointer rounded-full sm:w-24' alt="" />
      {
        userData ?
         <div className='w-8 h-8 flex justify-center items-center rounded-full bg-blue-200 text-white font-bold cursor-pointer mb-3 relative group'>
          {userData.name[0].toUpperCase()}
          <div className='absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-10 '>
            <ul className='list-none m-0 p-2 px-7 bg-gray-100 text-sm'>
              {!userData.isVerified && (<li onClick={sendVotp} className='flex w-full py-2 px-1 hover:bg-gray-200 cursor-pointer'>Verify Email</li>)}
              <li onClick={logout} className='w-full flex justify-between gap-2 py-2 px-1 hover:bg-gray-200 cursor-pointer pr-10'>Logout
                 <span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                       <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                    </svg>
                  </span>
                </li> 
            </ul>
          </div>
        </div> 
        :  (
          <button onClick={ () => navigate('/login')} className='flex cursor-pointer items-center mb-2 gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-gray-100 transition-all'>Login
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
            </svg>
         </button>
        )
      }
      
    </div>
  )
}

export default Navbar
