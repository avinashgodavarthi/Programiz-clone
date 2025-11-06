import React from 'react'
import { useNavigate } from 'react-router-dom'
import "./Nav.css"

function Nav(){
    var nav = useNavigate()
    function handleLogin(){
        nav('/login')
    }
    return(
        <div className='Nav'>
            <h1 style={{marginRight:'100px'}} ><strong>Programiz</strong></h1>
            <h3 className='h3'>Tutorials</h3>
            <h3 className='h3'>Examples</h3>
            <h3 className='h3'>Courses</h3>
            <input style={{borderRadius:'10px',height:'30px'}} placeholder=' 🔍  Search' type="text" />
            <button onClick={handleLogin} id='Login'>Login to pro</button>

        </div>
    ) 
}
export default Nav
