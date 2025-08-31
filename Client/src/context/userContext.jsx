import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

export const UserContext = createContext();

export const UserContextProvider = (props) => {

    axios.defaults.withCredentials = true

    const burl = import.meta.env.VITE_BACKEND_URL 
    const [loggedIn, setLoggedIn] = useState(false)
    const [userData, setUserData] = useState(false)

    const getAuthState = async () =>{
        try {
            const {data} = await axios.get(`${burl}/api/auth/isAuthenticated`)
            if (data.success) {
                setLoggedIn(true)
                getUserData()
            }
            
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    const getUserData = async () => {
        try {
           
            const {data} = await axios.get(`${burl}/api/user/data`)
            if (data.success) {
                setUserData(data.userData)
                console.log(userData);
                
            } else {
                 toast.error(data.message)
            }
            
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    useEffect(()=>{
        getAuthState()
    },[])

    const value = {
        burl,
        loggedIn,setLoggedIn,
        userData, setUserData,
        getUserData,

        
    }


    return (
        <UserContext.Provider value = {value}>
            {props.children}
        </UserContext.Provider>
    )
}