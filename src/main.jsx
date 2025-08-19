import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Jake from './Jake'
import Man from './Man'
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './Login'
import Dashboard from './Dashboard'
import UseNavClass from './UseNavClass'
import Project from './Project'
import Council from './Council'
import Animation from './Animation'
import Header from './Header'

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <BrowserRouter>
         <Header/>
         <Routes>
          <Route path='/login' element={<Login/>}></Route>
          <Route path='/dashboard' element={<Dashboard/>}></Route>
          <Route path='/usenavclass' element={<UseNavClass/>}></Route>
          <Route path='/man' element={<Man/>}></Route>
          <Route path='/jake' element={<Jake/>}></Route>
          <Route path='/project' element={<Project/>}></Route>
          <Route path='/council' element={<Council/>}></Route>
          <Route path='/Animation' element={<Animation/>}></Route>

         </Routes>
     </BrowserRouter>
  </StrictMode>,
)
