import React from 'react'
import img1 from './shourav-sheikh-xLfqx4Psf94-unsplash 1.png'
import piz from './pizza 1.png'
import fry from './fries 1.png'
import vid from './Group 14.png'

export default function Bheader() {
  return (
    <div className='xl:flex items-center justify-between mt-10'>
      <div className="relative xl:hidden block">
        <img src={img1} alt="" />
        <img src={piz} alt=""  className='absolute -top-30 -right-5'/>
        <img src={fry} alt=""  className='absolute top-130 right-91'/>
      </div>
      <div className="">
        <p className='xl:text-7xl text-3xl font-bold mt-10'>The Fastest<br></br> Pizza ⚡ Delivery</p>
        <p className='text-gray-400 xl:text-xl my-4'>We will deliver juicy pizza for your family in 30<br></br> minutes, if the courier is late - pizza is free!</p>
        <img src={vid} alt="" />
        <div className="border-2 border-[#FF6432] flex items-center rounded-full w-90">
          <button className='bg-[#FF6432] rounded-full px-15 py-3'>To order</button>
          <button className='text-[#FF6432] px-10 '>Pizza-Menu</button>
        </div>
      </div>
      <div className="relative xl:block hidden">
        <img src={img1} alt="" />
        <img src={piz} alt=""  className='absolute -top-30 -right-5'/>
        <img src={fry} alt=""  className='absolute top-130 right-91'/>
      </div>
    </div>
  )
}
