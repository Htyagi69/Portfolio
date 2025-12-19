import React from 'react'
import { NavLink } from 'react-router-dom'
function Navbar() {
    return (
       <header className='header'>
            <nav className='flex  text-lg gap-7 font-medium'>
            <NavLink to='/' className='w-20 h-10 rounded-lg font-bold bg-white items-center justify-center flex shadow-md'>
            <p className='text-blue-500'>HT</p>
            </NavLink>
                <NavLink to='/about' className={({isActive})=> isActive ? 'text-blue-500' : 'text-black'}>About</NavLink>
                <NavLink to='/projects' className={({isActive})=> isActive ? 'text-blue-500' : 'text-black'}>Projects</NavLink>
                <NavLink to='/contact' className={({isActive})=> isActive ? 'text-blue-500' : 'text-black'}>contact</NavLink>
            </nav>
       </header>
    )
}

export default Navbar
