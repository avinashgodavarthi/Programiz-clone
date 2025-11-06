import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Nav from './Nav'
import Programiz from './Programiz'
import Python from './Python'
import SQL from './SQL'
import HTML from './HTML'
import R from './R'
import CSS from './CSS'
import Javascript from './Javascript'
import Typescript from './Typescript'
import Java from './Java'
import C from './C'
import Cplus from './Cplus'
import Chash from './Chash'
import Go from './Go'
import Kotlin from './Kotlin'
import Swift from './Swift'
import DSA from './DSA'
import Rust from './Rust'
import Ruby from './Ruby'
import Numpy from './Numpy'
import Pandas from './Pandas'
import Login from './Login'




function App(){
  return(
    <div>
      
      <BrowserRouter>
      <Nav/>
      <Routes>
        <Route path='/' element={<Programiz/>}/>
        <Route path='/python' element={<Python/>}/>
        <Route path='/sql' element={<SQL/>}/>
        <Route path='/HTML' element={<HTML/>}/>
        <Route path='/R' element={<R/>}/>
        <Route path='/CSS' element={<CSS/>}/>
        <Route path='/Javascript' element={<Javascript/>}/>
        <Route path='/Typescript' element={<Typescript/>}/>
        <Route path='/Java' element={<Java/>}/>
        <Route path='/C' element={<C/>}/>
        <Route path='/Cplus' element={<Cplus/>}/>
        <Route path='/Chash' element={<Chash/>}/> 
        <Route path='/Go' element={<Go/>}/>
        <Route path='/Kotlin' element={<Kotlin/>}/>
        <Route path='/Swift' element={<Swift/>}/>
        <Route path='/DSA' element={<DSA/>}/>
        <Route path='/Rust' element={<Rust/>}/>
        <Route path='/Ruby' element={<Ruby/>}/>
        <Route path='/Numpy' element={<Numpy/>}/>
        <Route path='/Pandas' element={<Pandas/>}/>
        <Route path='/login' element={<Login/>}/>
        
        </Routes>
        </BrowserRouter>
    </div>
  )
}
export default App