import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Add from './components/Add'
import View from './components/View'
import Navbar from './components/Navbar'
import Name from './components/Name'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<View/>}/>
      <Route path='/add' element={<Add/>}/>
      <Route path='/name' element={<Name/>}/>
    </Routes> 
      
    </>
  )
}

export default App
