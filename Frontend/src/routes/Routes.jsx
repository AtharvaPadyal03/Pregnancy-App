import React from 'react'
import SignUp from '../components/Landing/SignUp'
import Login from '../components/Landing/Login'
import { Route,Routes } from 'react-router-dom'
import Navbar from '../components/Landing/Navbar'
import Landing from '../components/Landing/Landing'
import Books from '../components/Books'

const AppRoutes = () => {
  return (
    <Routes>
        <Route path='/register' element = {<SignUp/>} />
        <Route path='/login' element = {<Login/>} />
        <Route path='/navbar' element = {<Navbar/>} />
        <Route path='/landing' element = {<Landing/>} />
        <Route path='/books' element = {<Books/>} />
       
    </Routes>
  )
}

export default AppRoutes
