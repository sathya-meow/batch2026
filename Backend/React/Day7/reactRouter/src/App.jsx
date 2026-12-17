import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Students from './components/Students'


const App = () => {
  return (
<>

  <div className='flex justify-end gap-5 bg-yellow-200 p-5'>
    <NavLink to="/" className={({isActive}) => isActive ? "text-purple-600 font-bold" : "text-black"}>
    Home
    </NavLink>
    <NavLink to="/Students" className={({isActive}) => isActive ? "text-purple-600 font-bold" : "text-black"}>
    Students
    </NavLink>
    <NavLink to="/About" className={({isActive}) => isActive ? "text-purple-600 font-bold" : "text-black"}>
    About
    </NavLink>
    <NavLink to="/Contact" className={({isActive}) => isActive ? "text-purple-600 font-bold" : "text-black"}>
    ContactS
    </NavLink>

  </div>
  <Routes>
    <Route path='/' element={<Home />}/>
    <Route path='/Students' element={<Students />}/>
    <Route path='/About' element={<About />}/>
    <Route path='/Contact' element={<Contact />}/>
    
  </Routes>
  

  </>)
}

export default App