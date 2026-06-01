import './App.css'
import Header from './components/header/Header'
import Promo from './components/promo/Promo'
import Fears from './components/fears/Fears'
import { Route, Routes } from 'react-router-dom'
import Reallity from './components/reallity/Reallity'
import Plan from './components/plan/Plan'

function App() {
  return (
    <div className='container'>
      <Header />
      <Routes>
        <Route path='/' element={<Promo />} />
        <Route path='/fears' element={<Fears />} />
        <Route path='/reallity' element={<Reallity/>}/>
        <Route path='/plan' element={<Plan/>}/>
      </Routes>
    </div>
  )
}

export default App
