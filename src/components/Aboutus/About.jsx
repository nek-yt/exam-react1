import React from 'react'
import allpizza from './Group 60.png'
import pizza from './top-view-pepperoni-pizza-with-mushroom-sausages-bell-pepper-olive-corn-black-wooden 1.png'
import fry from './fries 1.png'
import pizz from './pizza 1.png'

export default function About() {
  return (
    <div className='xl:flex items-center justify-between'>
        <div className="relative xl:hidden block">
        <img src={pizza} alt="" />
        <img src={pizz} alt="" className='absolute -top-25 -right-5'/>
        <img src={fry} alt="" className='absolute top-105 right-100'/>
      </div>
      <div className="">
        <p className='xl:text-8xl text-4xl font-bold'>About us</p>
        <p className='text-gray-400 xl:text-xl my-1'>In just a couple of years, we have opened 6 outlets in different<br></br> cities: Kazan, Chelyabinsk, Ufa, Samara, Izhevsk, and in the future we plan to develop<br></br> the network in other major cities of Russia.</p>
        <img src={allpizza} alt="" />
        <p className='text-gray-400 xl:text-xl my-1'>The kitchen of each point is at least: 400-500 sq. m. meters, hundreds<br></br> of employees, smoothly performing work in order to receive / prepare / form /<br></br> deliver customer orders on time.</p>
      </div>
      <div className="relative xl:block hidden">
        <img src={pizza} alt=""  className=''/>
        <img src={pizz} alt="" className='absolute -top-25 -right-5'/>
        <img src={fry} alt="" className='absolute top-105 right-100'/>
      </div>
    </div>
  )
}
