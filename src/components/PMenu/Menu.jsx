import React, { useState } from 'react';
import img1 from './1617249653_40-p-pitstsa-na-belom-fone-krasivo-51 1 (2).png'
import img2 from './1617249653_40-p-pitstsa-na-belom-fone-krasivo-51 1 (3).png'

const pizza = [
  {id: 1,name: 'Italian',image: img1,filling: 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...',price: 8.35,sizes: [22, 28, 33],defaultSize: 28,},
  {id: 2,name: 'Venecia',image: img2,filling: 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...',price: 7.35,sizes: [22, 28, 33],defaultSize: 28,},
  {id: 3,name: 'Meat',image: img1,filling: 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...',price: 9.35,sizes: [22, 28, 33],defaultSize: 28,},
  {id: 4,name: 'Cheese',image: img2,filling: 'Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...',price: 8.35,sizes: [22, 28, 33],defaultSize: 28,}
];

const buttons = ['Show All', 'Meat', 'Vegetarian', 'Sea products', 'Mushroom'];

export default function PizzaMenu() {
  const [cnt, setCnt] = useState(0);
 

  function minus () {
    setCnt(cnt - 1)
  }

  function plus () {
    setCnt(cnt + 1)
  
  }

  return (
    <div className="min-h-screen text-white font-sans py-16 px-4 sm:px-8">
      <div className="max-w-8xl mx-auto space-y-12">
        
        <h1 className="text-center text-5xl font-black tracking-wide text-white">
          Menu
        </h1>

        <div className="flex flex-wrap justify-center items-center gap-4 max-w-4xl mx-auto">
          {buttons.map((category) => (
            <button
              key={category}
              className='border border-gray-500 rounded-full px-5 py-2 hover:bg-gray-600/50 hover:border-gray-300 transition-all'
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
          {pizza.map((pizza) => (
            <div 
              key={pizza.id} 
              className="bg-[#210A01] rounded-[32px] p-6 flex flex-col items-center text-center border border-white/5 shadow-xl hover:border-orange-500/20 transition-all duration-300"
            >
              <div className="relative w-44 h-44 mb-6 group">
                <div className="absolute inset-0rounded-full blur-xl opacity-50 group-hover:opacity-80 transition-opacity" />
                <img 
                  src={pizza.image} 
                  alt={pizza.name} 
                  className="w-full h-full object-cover rounded-full relative z-10 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] transform group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <h3 className="text-2xl font-bold tracking-tight mb-2">
                {pizza.name}
              </h3>

              <p className="text-xs text-gray-500 max-w-[200px] leading-relaxed mb-6 h-12 overflow-hidden">
                {pizza.filling}
              </p>

              <div className="flex items-center justify-center gap-3 mb-6">
                {pizza.sizes.map((size) => (
                  <button
                    key={size}
                    className='w-9 h-9 rounded-full text-xs font-bold transition-all flex items-center justify-center border border-gray-600 hover:bg-gray-600/50 hover:border-gray-300'
                  >
                    {size}
                  </button>
                ))}
              </div>

              <button className="border border-[#ff7a28]/40 text-[#ff7a28] text-xs font-semibold px-5 py-2 rounded-full mb-6 hover:bg-[#ff7a28]/10 transition-colors">
                + Ingredients
              </button>

              <div className="w-full flex items-center justify-between px-2 mb-6">
                <span className="text-2xl font-black tracking-tight">
                  {(pizza.price).toFixed(2).replace('.', ',')}$
                </span>

                <div className="flex items-center bg-transparent border border-gray-800 rounded-full p-1 gap-3">
                  <button 
                    onClick={minus}
                    className="w-7 h-7 rounded-full bg-stone-800/80 hover:bg-stone-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors text-lg font-bold"
                  >
                    -
                  </button>
                  <span className="text-sm font-bold w-4 text-center">
                    {cnt}
                  </span>
                  <button 
                    onClick={plus}
                    className="w-7 h-7 rounded-full bg-gradient-to-r from-[#ff7a28] to-[#ff9e59] flex items-center justify-center text-white shadow-sm text-lg font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-[#ff7a28] to-[#ff9e59] text-white font-medium py-3.5 rounded-full shadow-lg shadow-orange-600/10 hover:opacity-90 transition-opacity mt-auto">
                Order Now
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}