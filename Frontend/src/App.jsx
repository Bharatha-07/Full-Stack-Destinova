import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Purpose from './pages/Purpose'
import Navbar from './components/Navbar'
import Admin from './pages/Admin'


function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/purpose' element={<Purpose />} />
          <Route path='/admin' element={<Admin/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
