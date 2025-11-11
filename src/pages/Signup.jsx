import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
    const[userdetails,setuserDetails]=useState({fullName:'',phoneNumber:'',currentProffesion:'',email:'',password:'',Age:''});
    const navigate=useNavigate();


    const handelSignup=(e)=>{
        e.preventDefault();
        const current_user=JSON.parse(localStorage.getItem("userDetails"))  // to check if the user already exists with the same email or not

        if(current_user.email==userdetails.email){
            alert("user already exits with this email")
        }
        else {
            localStorage.setItem("userDetails",JSON.stringify(userdetails));
            navigate('/user-details');
        }
    }
    const handleChange = (e) => {
        console.log(e.target.name);
        
    setuserDetails({ ...userdetails, [e.target.name]: e.target.value });
  };
    
  return (
    <div className='text-white flex flex-col justify-center items-center pt-52 gap-5'>

        <p className='font-bold text-3xl'>Welcome Sir!</p>
        <form onSubmit={handelSignup} className='flex flex-col justify-center items-center gap-5'>
            <div className='flex flex-col font-bold gap-2'>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name='email' placeholder='enter your mail here...'  className='border-2 border-gray-500 rounded-lg px-2 py-1' value={userdetails.email}  onChange={handleChange}/>
            </div>
            <div className='flex flex-col font-bold gap-2'>
                <label htmlFor="fullName">FullName</label>
                <input type="text" name='fullName' id="fullName" placeholder='enter your full name here...'  className='border-2 border-gray-500 rounded-lg px-2 py-1' value={userdetails.fullName} onChange={handleChange}/>
            </div>
            <div className='flex flex-col font-bold gap-2'>
                <label htmlFor="phoneNumber">phoneNumber</label>
                <input type="text" id="phoneNumber" name='phoneNumber' placeholder='enter your phone here...'  className='border-2 border-gray-500 rounded-lg px-2 py-1' value={userdetails.phoneNumber} onChange={handleChange}/>
            </div>
            <div className='flex flex-col font-bold gap-2'>
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name='password' placeholder='enter your password here...'  className='border-2 border-gray-500 rounded-lg px-2 py-1' value={userdetails.password} onChange={handleChange}/>
            </div>
            <button type='submit' className='bg-orange-400 text-black font-bold px-4 py-2 rounded-lg'>Lets Go!</button>

        </form>
                <Link to={'/login'} className='text-amber-100'>Already have a Account?</Link>


      
    </div>
  )
}

export default Signup
