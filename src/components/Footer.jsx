import React from 'react';

export default function Footer() {
  return (
    <div className="bg-[#170A00] text-white font-sans pt-16 pb-8 px-4 md:px-12 border-t border-stone-900">
      <div className="">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-4 pb-12">
          
          <div className="col-span-2 md:col-span-1">
            <div className="text-2xl font-black tracking-tight text-[#ff6432]">
              pizzashop
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="text-gray-400 font-medium mb-1">Home</div>
            <div className="text-gray-500 text-sm hover:text-white cursor-pointer transition-colors">To Order</div>
            <div className="text-gray-500 text-sm hover:text-white cursor-pointer transition-colors">About us</div>
            <div className="text-gray-500 text-sm hover:text-white cursor-pointer transition-colors">Events</div>
            <div className="text-gray-500 text-sm hover:text-white cursor-pointer transition-colors">Menu</div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="text-gray-400 font-medium mb-1">Events</div>
            <div className="text-gray-500 text-sm hover:text-white cursor-pointer transition-colors">3 Pizza 1 Free Coffee</div>
            <div className="text-gray-500 text-sm hover:text-white cursor-pointer transition-colors">2 Pizza for 1 Price</div>
            <div className="text-gray-500 text-sm hover:text-white cursor-pointer transition-colors">Kitchen Tour</div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="text-gray-400 font-medium mb-1">Menu</div>
            <div className="text-gray-500 text-sm hover:text-white cursor-pointer transition-colors">Show All</div>
            <div className="text-gray-500 text-sm hover:text-white cursor-pointer transition-colors">Seaproducts</div>
            <div className="text-gray-500 text-sm hover:text-white cursor-pointer transition-colors">Vegan</div>
            <div className="text-gray-500 text-sm hover:text-white cursor-pointer transition-colors">Meat</div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="text-gray-400 font-medium mb-1">About Us</div>
            <div className="text-gray-500 text-sm hover:text-white cursor-pointer transition-colors">Our History</div>
            <div className="text-gray-500 text-sm hover:text-white cursor-pointer transition-colors">Why We?</div>
          </div>

        </div>

        <div className="border-t border-stone-900/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-[#ff6432] text-lg font-bold tracking-wide">
            +7 (937) 333-55-33
          </div>

          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full border border-stone-800 flex items-center justify-center text-gray-400 hover:text-[#ff6432] hover:border-[#ff6432] transition-all cursor-pointer">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </div>
            <div className="w-8 h-8 rounded-full border border-stone-800 flex items-center justify-center text-gray-400 hover:text-[#ff6432] hover:border-[#ff6432] transition-all cursor-pointer">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
              </svg>
            </div>
            <div className="w-8 h-8 rounded-full border border-stone-800 flex items-center justify-center text-gray-400 hover:text-[#ff6432] hover:border-[#ff6432] transition-all cursor-pointer">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}