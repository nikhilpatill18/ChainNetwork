import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const UserDetails = () => {
  const [userdetails, setUserDetails] = useState({
    fullName: '',
    phoneNumber: '',
    currentProffesion: '',
    email: '',
    password: '',
    Age: ''
  });
  const navigate = useNavigate();

  

  const handleChange = (e) => {
    setUserDetails({ ...userdetails, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem('userDetails', JSON.stringify(userdetails));
    alert('Profile updated successfully!');
  };
  const handleLogout = () => {
    localStorage.removeItem('userDetails');
    navigate('/login');
  };
  useEffect(() => {
    const storedUser = localStorage.getItem('userDetails');
    if (storedUser) {
      setUserDetails(JSON.parse(storedUser));
    } else {
      alert('No user found! Please signup first.');
      navigate('/signup');
    }
  }, [navigate]);

  return (
    <div className="text-white flex flex-col justify-center items-center pt-32 gap-5">
      <p className="font-bold text-3xl">Your Account Details</p>

      <form
        onSubmit={handleSave}
        className="flex flex-col justify-center items-center gap-5 w-full max-w-md"
      >
        {/* Full Name */}
        <div className="flex flex-col font-bold gap-2 w-full">
          <label htmlFor="fullName">Full Name</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            placeholder="Enter your full name"
            className="border-2 border-gray-500 rounded-lg px-2 py-1"
            value={userdetails.fullName}
            onChange={handleChange}
          />
        </div>

        {/* Email */}
        <div className="flex flex-col font-bold gap-2 w-full">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            className="border-2 border-gray-500 rounded-lg px-2 py-1 "
            value={userdetails.email}
            onChange={handleChange}
          />
        </div>

        {/* Phone */}
        <div className="flex flex-col font-bold gap-2 w-full">
          <label htmlFor="phoneNumber">Phone Number</label>
          <input
            type="text"
            id="phoneNumber"
            name="phoneNumber"
            placeholder="Enter your phone number"
            className="border-2 border-gray-500 rounded-lg px-2 py-1 "
            value={userdetails.phoneNumber}
            onChange={handleChange}
          />
        </div>

        {/* Profession */}
        <div className="flex flex-col font-bold gap-2 w-full">
          <label htmlFor="currentProffesion">Current Profession</label>
          <input
            type="text"
            id="currentProffesion"
            name="currentProffesion"
            placeholder="Enter your profession"
            className="border-2 border-gray-500 rounded-lg px-2 py-1 "
            value={userdetails.currentProffesion}
            onChange={handleChange}
          />
        </div>

        {/* Age */}
        <div className="flex flex-col font-bold gap-2 w-full">
          <label htmlFor="Age">Age</label>
          <input
            type="number"
            id="Age"
            name="Age"
            placeholder="Enter your age"
            className="border-2 border-gray-500 rounded-lg px-2 py-1"
            value={userdetails.Age}
            onChange={handleChange}
          />
        </div>

        {/* Password */}
        <div className="flex flex-col font-bold gap-2 w-full">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            className="border-2 border-gray-500 rounded-lg px-2 py-1 "
            value={userdetails.password}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="bg-orange-400 text-black font-bold px-4 py-2 rounded-lg"
        >
          Save Changes
        </button>

        <button
            type="button"
            onClick={handleLogout}
            className="bg-red-500 text-white font-bold px-4 py-2 rounded-lg"
          >
            Logout
          </button>
      </form>
    </div>
  );
};

export default UserDetails;
