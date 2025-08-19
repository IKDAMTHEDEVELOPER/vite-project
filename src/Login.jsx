import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { KeleContext } from './UseContext'

function Login() {
    let navigate = useNavigate
    let {myTheme} = useContext(KeleContext)

    let forSubmit =(gold)=>
      gold.preventDefault()
      navigate('/dashboard')

  return (
    <form onSubmit={forSubmit} className= {`flex justify-center items-center flex-col gap-[30px] ${myTheme == true? " bg-white text-black" : " bg-slate-600 text-white"}`}>
        <h1 className=' text-center text-4xl font-bold'>Signup Form</h1>
        <div className=' p-3 rounded-md bg-indigo-800 text-white min-w-[300px] flex flex-col gap-[20px]'>
            <label className=' flex flex-col'>
              Firstname
              <input type="text" required className=' bg-white border-black border-solid border-2 p-2'/>
            </label>
            <label className=' flex flex-col'>
              Firstname
              <input type="text" required className=' bg-white border-black border-solid border-2 p-2 placeholder:firstname'/>
            </label>
            <label className=' flex flex-col'>
              Lastname
              <input type="text" required className=' bg-white border-black border-solid border-2 p-2 placeholder:lastname'/>
            </label>
            <label className=' flex flex-col'>
              Email
              <input type="text" required className=' bg-white border-black border-solid border-2 p-2 placeholder:email'/>
            </label>
            <label className=' flex flex-col'>
              Password
              <input type="text" required className=' bg-white border-black border-solid border-2 p-2 placeholder:password'/>
            </label>
        </div>
    </form>
    
  )
}

export default Login