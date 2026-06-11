import React from 'react';
import img1 from './Rectangle 10.png';
import img2 from './Rectangle 11.png';
import img3 from './alex-haney-CAhjZmVk5H4-unsplash 1.png';
import img4 from './Rectangle 9.png';
import img5 from './Rectangle 10 (1).png';
import img6 from './Rectangle 11 (1).png';
import img7 from './Rectangle 12.png';

export default function EventsGrid() {
  return (
    <div className="min-h-screen text-white font-sans py-16 px-4 md:px-12 relative overflow-hidden">
      <div className="grid grid-cols-12 gap-6 relative z-10">
        
        <div className="col-span-12 md:col-span-6 md:col-start-7 row-start-1 flex flex-col justify-center pl-0 md:pl-8 pb-6 md:pb-0 min-h-[180px]">
          <div className="text-5xl md:text-6xl font-black tracking-wide mb-4 text-white">
            Events
          </div>
          <div className="text-gray-400 text-sm md:text-base max-w-md leading-relaxed">
            There are regular events in our pizzeria that will allow you to eat delicious food for a lower price!
          </div>
        </div>

        <div className="col-span-12 sm:col-span-6 md:col-span-3 h-[220px] relative rounded-[28px] overflow-hidden shadow-lg border border-white/5">
          <img src={img1} alt="How we cooking" className="w-full h-full object-cover brightness-[0.6]" />
          <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
            <div className="text-xl font-black tracking-wide max-w-[180px] leading-tight">
              HOW WE COOKING
            </div>
            <div className="w-28 py-2 bg-gradient-to-r from-[#ff7a28] to-[#ff9e59] text-white text-xs font-bold rounded-full shadow-md text-center cursor-pointer">
              More
            </div>
          </div>
        </div>

        <div className="col-span-12 sm:col-span-6 md:col-span-3 h-[220px] relative rounded-[28px] overflow-hidden shadow-lg border border-white/5">
          <img src={img2} alt="Our blog" className="w-full h-full object-cover brightness-[0.6]" />
          <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
            <div className="text-xl font-black tracking-wide max-w-[180px] leading-tight">
              OUR BLOG
            </div>
            <div className="w-28 py-2 bg-gradient-to-r from-[#ff7a28] to-[#ff9e59] text-white text-xs font-bold rounded-full shadow-md text-center cursor-pointer">
              More
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-6 h-[260px] relative rounded-[28px] overflow-hidden shadow-lg border border-white/5">
          <img src={img3} alt="Two pizza for 1 price" className="w-full h-full object-cover brightness-[0.55]" />
          <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
            <div className="text-2xl font-black tracking-wide max-w-[240px] leading-tight">
              TWO PIZZA FOR 1 PRICE
            </div>
            <div className="w-32 py-2.5 bg-gradient-to-r from-[#ff7a28] to-[#ff9e59] text-white text-xs font-bold rounded-full shadow-md text-center cursor-pointer">
              More
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-6 h-[260px] relative rounded-[28px] overflow-hidden shadow-lg border border-white/5">
          <img src={img4} alt="Kitchen tour" className="w-full h-full object-cover brightness-[0.55]" />
          <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
            <div className="text-2xl font-black tracking-wide max-w-[240px] leading-tight">
              KITCHEN TOUR
            </div>
            <div className="w-32 py-2.5 bg-gradient-to-r from-[#ff7a28] to-[#ff9e59] text-white text-xs font-bold rounded-full shadow-md text-center cursor-pointer">
              More
            </div>
          </div>
        </div>

        <div className="col-span-12 sm:col-span-6 md:col-span-3 h-[240px] relative rounded-[28px] overflow-hidden shadow-lg border border-white/5">
          <img src={img5} alt="Free coffee for 3 pizza" className="w-full h-full object-cover brightness-[0.6]" />
          <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
            <div className="text-xl font-black tracking-wide max-w-[200px] leading-tight">
              FREE COFFEE FOR 3 PIZZA
            </div>
            <div className="w-28 py-2 bg-gradient-to-r from-[#ff7a28] to-[#ff9e59] text-white text-xs font-bold rounded-full shadow-md text-center cursor-pointer">
              More
            </div>
          </div>
        </div>

        <div className="col-span-12 sm:col-span-6 md:col-span-3 h-[240px] relative rounded-[28px] overflow-hidden shadow-lg border border-white/5">
          <img src={img6} alt="Our instagram" className="w-full h-full object-cover brightness-[0.6]" />
          <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
            <div className="text-xl font-black tracking-wide max-w-[200px] leading-tight">
              OUR INSTAGRAM
            </div>
            <div className="w-28 py-2 bg-gradient-to-r from-[#ff7a28] to-[#ff9e59] text-white text-xs font-bold rounded-full shadow-md text-center cursor-pointer">
              More
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-4 h-[240px] relative rounded-[28px] overflow-hidden shadow-lg border border-white/5">
          <img src={img7} alt="Where are you choose us" className="w-full h-full object-cover brightness-[0.6]" />
          <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
            <div className="text-xl font-black tracking-wide max-w-[200px] leading-tight">
              WHERE ARE YOU CHOOSE US?
            </div>
            <div className="w-28 py-2 bg-gradient-to-r from-[#ff7a28] to-[#ff9e59] text-white text-xs font-bold rounded-full shadow-md text-center cursor-pointer">
              More
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}