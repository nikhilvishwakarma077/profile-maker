import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {

    const navigate = useNavigate()

    return (
        <div className='w-full h-15 bg-gray-700 flex items-center justify-between px-20'>
            <h1 className='text-3xl border p-2 cursor-pointer rounded text-blue-200 font-semibold'
                onClick={() => { navigate('/profiles') }}
            >All Users Profile</h1>
            <button className=' font-semibold  rounded px-3 py-2 bg-blue-500 hover:bg-blue-700 cursor-pointer text-white'
                onClick={() => navigate('/')}
            >Create Profile</button>
        </div>
    )
}

export default Navbar
