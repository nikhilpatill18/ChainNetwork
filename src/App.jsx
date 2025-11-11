import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './pages/Login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Signup from './pages/Signup'
import UserDetails from './pages/UserDetails'
import Protectedroute from './Components/Protectedroute'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className='bg-black h-screen w-full text-white'>
<BrowserRouter>
<Routes>
  <Route path='login' element={<Login/>}/>
  <Route path='signup' element={<Signup/>}/>
  <Route path='user-details' element={<UserDetails/>}/>
</Routes>
</BrowserRouter>
     </div>
    </>
  )
}

export default App
