import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ totalItems }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#4a3728] text-[#fcfaf7] shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo - Terinspirasi dari desain industrial kafenya */}
          <div className="shrink-0 flex items-center">
            <div to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 border-2 border-[#d4a373] rounded-full flex items-center justify-center">
                <span className="text-[#d4a373] font-serif text-xl font-bold">C</span>
              </div>
              <span className="text-2xl font-serif tracking-widest uppercase font-bold">
                Brew<span className="text-[#d4a373]">Space</span>
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8 uppercase text-sm tracking-widest font-medium">
              <Link to="/menu" className="hover:text-[#d4a373] transition duration-300">Menu</Link>
              <Link to="/pesanan" className="relative group">
        <span className="bg-[#d4a373] px-4 py-2 rounded-full text-[#4a3728] font-bold text-sm">
          🛒 Pesanan
        </span>
        
        {/* Jika ada pesanan (lebih dari 0), tampilkan lingkaran angka */}
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#4a3728] animate-pulse">
            {totalItems}
          </span>
        )}
      </Link>
              <Link to="/ourstory" className="hover:text-[#d4a373] transition duration-300">Our Story</Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-[#d4a373] hover:text-white outline-none"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Content */}
      {isOpen && (
        <div className="md:hidden bg-[#3a2b1f] border-t border-[#5d4533] animate-fade-in-down">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-center">
            <Link to="/menu" className="block px-3 py-4 hover:bg-[#4a3728]">Menu</Link>
            <Link to="/pesanan" className="relative group">
        <span className="bg-[#d4a373] px-4 py-2 rounded-full text-[#4a3728] font-bold text-sm">
          🛒 Pesanan
        </span>
        
        {/* Jika ada pesanan (lebih dari 0), tampilkan lingkaran angka */}
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#4a3728] animate-pulse">
            {totalItems}
          </span>
        )}
      </Link>
            <Link to="/ourstory" className="block px-3 py-4 hover:bg-[#4a3728]">Our Story</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;