import { Handbag, Menu } from 'lucide-react'
import React from 'react'

export default function Header() {
  return (
    <>
     <div className="flex items-center justify-between ">
        <p className='text-4xl font-bold text-[#FF6432]'>pizzashop</p>
      <div className="xl:block hidden">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-10 mr-160">
          <p>Home</p>
          <p>Menu</p>
          <p>Events</p>
          <p>About us</p>
        </div>
        <div className="flex items-center gap-10">
            <button className='bg-[#FF6432] px-10 py-3 rounded-full'>Log in</button>
            <button className='bg-[#FF6432] px-4 py-4 rounded-full text-white'><Handbag /></button>
            
        </div>
      </div>
      </div>
        <Menu className='text-[#FF6432] xl:hidden block'/>
     </div> 
    </>
  )
}