import React from 'react'
import Login from '../pages/Login';
import { useNavigate } from 'react-router-dom';

const Protectedroute = ({children}) => {
    const navigate=useNavigate()
    const auth_user=JSON.parse(localStorage.getItem("userDetails"));
    if(!auth_user){
        navigate('/login')
    }
  return (
    <div>
        {children}
      
    </div>
  )
}

export default Protectedroute
