import React from 'react'
import back from './Rectangle 13.png'

export default function Pizza() {
  return (
    <div className='bg-center bg-cover bg-no-repeat xl:h-[500px]  h-[200px] rounded-3xl' style={{backgroundImage: `url(${back})`}}>
      <p className='text-center xl:pt-50 pt-20 xl:text-8xl text-xl font-bold'>MOST POPULAR PIZZA</p>
    </div>
  )
}
