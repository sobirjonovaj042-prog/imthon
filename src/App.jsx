import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Routes,Route } from 'react-router-dom'
import Salom from './Salom'
import Mis from './Mis'
import Jung from './Jong'
import Alfon from './Alfon'
import Jamp from './Jamp'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Routes>
       <Route path='/salom' element={<Salom />} />
       <Route path='/mis' element={<Mis />} />
        <Route path='/jung' element={<Jung />} />
           <Route path='/alfon' element={<Alfon />} />
              <Route path='/jamp' element={<Jamp />} />
     </Routes>
    </>
  )
}

export default App
