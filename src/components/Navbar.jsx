import React from 'react'
import { NavLink, Link } from 'react-router-dom';
import { useState } from 'react';
import { AiOutlineMenu, AiOutlineClose} from "react-icons/ai";


function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    function toggleMenu(){
        setIsOpen(!isOpen);
    }
    function closeMenu(){
        setIsOpen(false);
    }

  return (
    <div className={'sticky top-0 z-[20] mx-auto bg-black flex w-full justify-between items-center h-24 border-b-2 border-sky-400'}>
    <h1 className={'text-white ml-3 text-2xl underline font-serif'}><Link to="/">Portfolio</Link></h1>
    <nav className={'flex justify-end w-1/3'}>
        {/* Mobile Navigation Icon */}
        <button className="text-white md:hidden" onClick={toggleMenu}>{isOpen ? <AiOutlineClose size={40}/> : <AiOutlineMenu size={40}/>}</button>
        {/* Mobile Navigation Links */}
      {isOpen && (
      <div className={'md-hidden fixed top-0 left-0 w-2/3 h-full ease-in-out duration-700'}>
        <h1 className={'text-white ml-4 text-2xl underline font-serif bg-black'}><Link to="/">Portfolio</Link></h1>
          <ul className={'uppercase bg-black list-none'}>
            <li onClick={closeMenu} className={'block no-underline text-white text-lg p-4'}><NavLink to="/">Home</NavLink></li>
            <li onClick={closeMenu} className={'block no-underline text-white text-lg p-4'}><NavLink to="/about">About</NavLink></li>
            <li onClick={closeMenu} className={'block no-underline text-white text-lg p-4'}><NavLink to="/projects">Projects</NavLink></li>
            <li onClick={closeMenu} className={'block no-underline text-white text-lg p-4'}><NavLink to="/skills">Skills</NavLink></li>
            <li onClick={closeMenu} className={'block no-underline text-white text-lg p-4'}><NavLink to="/contact">Contact</NavLink></li>
      </ul>
      </div>)}
        {/* Desktop Navigation Links */}
      <div className={'hidden w-full md:flex justify-between items-center'}>
        <ul className={'flex text-white'}>
          <li onClick={closeMenu} className={'p-4'}><NavLink to="/" className={({isActive})=> isActive ? "active" : null}>Home</NavLink></li>
          <li onClick={closeMenu} className={'p-4'}><NavLink to="/about" className={({isActive})=> isActive ? "active" : null}>About</NavLink></li>
          <li onClick={closeMenu} className={'p-4'}><NavLink to="/projects" className={({isActive})=> isActive ? "active" : null}>Projects</NavLink></li>
          <li onClick={closeMenu} className={'p-4'}><NavLink to="/skills" className={({isActive})=> isActive ? "active" : null}>Skills</NavLink></li>
          <li onClick={closeMenu} className={'p-4'}><NavLink to="/contact" className={({isActive})=> isActive ? "active" : null}>Contact</NavLink></li>
      </ul>
      </div>
    </nav>

    </div>
  )
}

export default Navbar