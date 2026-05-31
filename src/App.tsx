import { useState } from 'react'
import './App.css'
import Header from './components/header/Header'
import Promo from './components/promo/Promo'
import Fears from './components/fears/Fears'
import { Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='container'>
      <Header />
      <Routes>
        <Route path='/' element={<Promo />} />
        <Route path='/fears' element={<Fears />} />
      </Routes>
    </div>
  )
}

export default App
