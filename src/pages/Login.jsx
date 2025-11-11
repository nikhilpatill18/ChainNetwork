import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const[email,setemail]=useState();
    const [password,setpassword]=useState();
    const navigate=useNavigate();

    const handleLogin=(e)=>{
        e.preventDefault();
        const userdetails=JSON.parse(localStorage.getItem("userDetails"))
        if((userdetails.email==email)&&(userdetails.password==password)){
            navigate('/user-details')
        }
        else{
            console.log("hey");
            
        }
        
    }
  return (
    <div className='text-white flex flex-col justity-center items-center pt-52 gap-5'>
        <p className='font-bold text-[32px]'>Welcome back! </p>

        <form className='flex flex-col gap-5' onSubmit={handleLogin}  >

            <div className='flex flex-col font-bold gap-2'>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder='enter your mail here...'  className='border-2 border-gray-500 rounded-lg px-2 py-1' value={email} onChange={(e)=>setemail(e.target.value)}/>
            </div>
            <div className='flex flex-col font-bold gap-2'>
                <label htmlFor="password">Password</label>
                <input type="password" id="password" placeholder='enter your password here...'  className='border-2 border-gray-500 rounded-lg px-2 py-1' value={password} onChange={(e)=>setpassword(e.target.value)}/>
            </div>
            <button type='submit' className='bg-orange-400 text-black font-bold px-4 py-2 rounded-lg'>Login</button>
        </form>
        <Link to={'/signup'} className=''>Are you new?</Link>
        
      
    </div>
  )
}

export default Login
