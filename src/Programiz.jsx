import React from 'react'
import { useNavigate } from 'react-router-dom'
import "./Programiz.css"

function Programiz(){
    var navigate = useNavigate()
  



    return(
        <div>
            <h1 style={{display:'flex',justifyContent:'center',alignContent:'center',marginTop:'100px'}}>Learn Programiz For Free</h1>

            <div id='div2'>
            <button  onClick={()=> navigate('/Python')} className="btn1">Python</button>
            <button onClick={()=> navigate('/SQL')} className='btn1'>SQL</button>
            <button onClick={()=> navigate('/R')} className='btn1'>R</button>
            <button onClick={()=> navigate('/HTML')} className='btn1'>HTML</button>
            <button onClick={()=> navigate('/CSS')} className='btn1'>CSS</button>
            <button onClick={()=> navigate('Javascript')} className='btn1'>JavaScript</button>
        </div>
        <div id='div3'>
            <button onClick={()=> navigate('/Typescript')} className='btn2'>TypeScript</button>
            <button onClick={()=> navigate('/Java')} className='btn2'>Java</button>
            <button onClick={()=> navigate('/C')} className='btn2'>C</button>
            <button onClick={()=> navigate('/Cplus')} className='btn2'>C++</button>
            <button onClick={()=> navigate('/Chash')} className='btn2'>C#</button>
            <button onClick={()=> navigate('/Go')} className='btn2'>Go</button>
        </div>
        <div id='div4'>
            <button onClick={()=> navigate('/Kotlin')} className='btn3'>Kotlin</button>
            <button onClick={()=> navigate('/Swift')} className='btn3'>Swift</button>
            <button onClick={()=> navigate('/DSA')} className='btn3'>DSA</button>
            <button onClick={()=> navigate('/Numpy')} className='btn3'>NumPY</button>
            <button onClick={()=> navigate('/Pandas')} className='btn3'>Pandas</button>
            <button onClick={()=> navigate('/Rust')} className='btn3'>Rust</button>
        </div>

        <div id='div5'>
            <button onClick={()=> navigate('/Ruby')} className='btn4'>Ruby</button>
        </div>
            
            
        </div>
    )
}
export default Programiz