import React from 'react'
import Header from './components/Header'
import Bheader from './components/Bheader/Bheader'
import PizzaMenu from './components/PMenu/Menu'
import Pizza from './components/PizzaBack/Pizza'
import PTmenu from './components/PTmenu/PTmenu'
import Back from './components/Background/Back'
import AboutUs from './components/Aboutus/About'
import Footer from './components/Footer'

export default function () {
  return (
    <div className='bg-[#1E0C00] text-white p-6'>
      <Header />
      <Bheader />
      <PizzaMenu />
      <Pizza />
      <PTmenu />
      <Back />
      <AboutUs />
      <Footer />
    </div>
  )
}
