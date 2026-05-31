// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Products from './components/Products'
import Slider from './components/Slider'
import About from './components/About'
import ProductDetails from './components/ProductDetails'

function App() {

  return (
    <div className='App'>
      <Navbar />
      <Routes>
        <Route path='/' element={
          <>
            <Slider />
            <Products />
          </>
        } />

        <Route path='about' element={<About/>}/>

        <Route path='product/:productId' element={<ProductDetails />} />

      </Routes>
    </div>
  )
}

export default App
