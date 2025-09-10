import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Auth from './pages/Auth'
import Home from './pages/Home'
import Display from './pages/Todo'
import Todo from './pages/Todo'


function App() {

  return (
    <>
     <Routes>
       <Route path="/"   element={<Home/>}/>
       <Route path="/login"   element={<Auth/>}/>
      <Route path="/register"   element={<Auth insideRegister={true}/>}/>
         <Route path="/display"   element={<Todo/>}/>

      </Routes> 
    </>
  )
}

export default App
