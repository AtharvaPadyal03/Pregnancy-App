import React from 'react'
import SignUp from '../components/SignUp'
import Login from '../components/Login'
import { Route,Routes } from 'react-router-dom'
import Landing from '../components/Landing/Landing'
import Books from '../components/Books'
import Diet from '../components/Diet'
import Hospital from '../components/Hospital'

const AppRoutes = () => {
  return (
    <Routes>
        <Route path='/register' element = {<SignUp/>} />
        <Route path='/login' element = {<Login/>} />
        <Route path='/landing' element = {<Landing/>} />
        <Route path='/books' element = {<Books/>} />
        <Route path='/diet' element = {<Diet/>} />
        <Route path='/hospital' element = {<Hospital/>} />
    </Routes>
  )
}

export default AppRoutes
