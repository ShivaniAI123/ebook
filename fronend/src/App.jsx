import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import { Route, Routes } from 'react-router-dom'
import Home from './home/Home'
import Hero from './component/Hero'
import Footer from './component/Footer'
import Library from './component/Library'
import Psycology from './component/Psycology'
import Business from './component/Business'
import History from './component/History'
import Horror from './component/Horror'
import Mystery from './component/Mystery'
import Life from './component/Life'
import Success from './component/Success'
import Fantasy from './component/Fantasy'
import Cartoon from './component/Cartoon'
import Adult from './component/Adult'
import Tech from './component/Tech'
import Culture from './component/Culture'
import Auther from './component/Auther'
import About from './component/About'
import Contact from './component/Contact'
import Profile from './component/Profile'
import Cart from './component/Cart'





function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/ Hero' element={<Hero />} />
        <Route path='/Footer' element={<Footer />} />
        <Route path='/Library' element={<Library />} />
        <Route path='/Psycology' element={<Psycology />} />
        <Route path='/Business' element={<Business />} />
        <Route path='/History' element={<History />} />
        <Route path='/Horror' element={<Horror />} />
        <Route path='/Mystery' element={<Mystery />} />
        <Route path='/Life' element={<Life />} />
        <Route path='/Success' element={<Success />} />
        <Route path='/Fantasy' element={<Fantasy />} />
        <Route path='/Cartoon' element={<Cartoon />} />
        <Route path='/Adult' element={<Adult />} />
        <Route path='/Tech' element={<Tech />} />
        <Route path='/Culture' element={<Culture />} />
        <Route path='/Auther' element={<Auther />} />
        <Route path='/About' element={<About />} />
        <Route path='/Contact' element={<Contact />} />
        <Route path='/Profile' element={<Profile />} />
        <Route path='/Cart' element={<Cart />} />
      </Routes>

    </>
  )
}

export default App
