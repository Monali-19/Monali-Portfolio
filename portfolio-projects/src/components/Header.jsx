import React, { useState } from 'react'
import { Menu,X } from "lucide-react";

const Header = () => {
    const [isMenuOpen, setisMenuOpen] = useState(false)
    const menuItem=[
        {name:'Education', href:'#education'},
        {name:'Certifications', href:'#certification'},
        {name:'About Me', href:'#about'},
        {name:'Skills', href:'#skills'},
        {name:'Projects', href:'#projects'}
    ]
    const scrollToSection=(href)=>{
      setisMenuOpen(false);
      document.querySelector(href)?.scrollIntoView({
        behavior:'smooth'
      })
    }
  return (
    
    <header className='relative z-50 px-6 py-7'>
      <div className='max-w-7xl mx-auto flex justify-between items-center'>
        <div className='text-white text-3xl font-black cursor-pointer'>
          PORTFOLIO <span className='text-primary'>.</span>
        </div>
        <nav className='hidden md:flex items-center gap-10'>
          <ul className='flex gap-8'>
            {menuItem.map((item)=>(
              <li key={item.name}>
                <button onClick={()=>scrollToSection(item.href)}
                  className='text-gray-300 hover:text-white text-base font-medium transition-colors'>
                  {item.name}
                  </button> 
              </li>
            ))}
          </ul>
          <button onClick={()=> scrollToSection('#contact')}
            className=' font-semibold bg-primary hover:bg-primary/90 transition-all'>
              Contact Me
          </button>
        </nav>
        <button className='md:hidden text-white' 
        onClick={()=> setisMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <x size={32}/>:<Menu/>}

        </button>

      </div>
      {isMenuOpen && (
        <div className='fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden'
        onClick={()=> setisMenuOpen(false)}>
        </div>
      )}
      <div className={ `fixed top-0 right-0 h-full w-80 bg-[#111827] z-50 transition-transform duration-300 md:hidden 
      ${
        isMenuOpen ? 'translate-x-0': 'translate-x-full'
      } p-8 flex-col `}>
        <button className='self-end text-white mb-10'
        onClick={()=> setisMenuOpen(false)}>
          <X size={32}/>
        </button>
        <ul className='flex flex-col gap-8'>
          {menuItem.map((item)=>(
            <li key={item.name}>
              <button onClick={()=> scrollToSection(item.href)}
                className='text-white text-xl font-semibold hover:text-primary transition-colors'>
                  {item.name}
                </button>
            </li>
          ))}
          <li className='pt-6'>
            <button onClick={()=> scrollToSection('#contact')}
              className='w-full bg-primary text-white py-4 rounded-xl text-lg font-bold'>
                Contact Me
              </button>
          </li>
        </ul>

      </div>
    </header>
  )
}

export default Header