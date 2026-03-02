import React, { useState } from 'react';

const menuItems = [
  { id: 1, name: "Espresso Deep", category: "Coffee", price: "25k", img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400" },
  { id: 2, name: "Croissant Almond", category: "Food", price: "30k", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400" },
  { id: 3, name: "Matcha Latte", category: "Non-Coffee", price: "28k", img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400" },
  { id: 4, name: "Beef Burger", category: "Food", price: "45k", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { id: 5, name: "Americano", category: "Coffee", price: "25k", img:"https://images.unsplash.com/photo-1580661869408-55ab23f2ca6e?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YW1lcmljYW5vfGVufDB8fDB8fHww"}
];

const OrderMenu = ({ addToCart }) => {
  const [activeCategory,  setActiveCategory] = useState("All")

  const filteredItems = activeCategory === "All"
  ? menuItems
  : menuItems.filter(item => item.category === activeCategory);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#f8f9fa] font-sans">
      
      {/* SIDEBAR - Seperti pada gambar referensi */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-200 p-6">
        <h2 className="text-xl font-bold text-[#4a3728] mb-6">Categories</h2>
        <ul className="space-y-2">
          {["All", "Coffee", "Food", "Non-Coffee"].map((cat) => (
            <li key={cat}>
              <button 
                onClick={() => setActiveCategory(cat)}
                className={`w-full text-left px-4 py-2 rounded-md transition ${
                  activeCategory === cat 
                  ? 'bg-[#4a3728] text-white shadow-md' 
                  : 'text-gray-600 hover:bg-[#fcfaf7] hover:text-[#4a3728]'
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* MAIN CONTENT - Grid Cards */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800 italic">BrewSpace <span className="text-[#d4a373]">Collections</span></h1>
          <span className="text-sm text-gray-500">{filteredItems.length} Items found</span>
        </div>

        {/* Grid Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
              {/* Image Section */}
              <div className="relative h-48 bg-gray-100 overflow-hidden">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                <span className="absolute top-2 left-2 bg-white/90 px-2 py-1 text-[10px] uppercase tracking-wider font-bold rounded shadow-sm">
                  {item.category}
                </span>
              </div>

              {/* Info Section */}
              <div className="p-4">
                <h3 className="text-gray-800 font-semibold truncate">{item.name}</h3>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-lg font-bold text-[#4a3728]">{item.price}</span>
                  <button onClick={() => addToCart(item)} className="p-2 bg-[#fcfaf7] border border-[#4a3728] text-[#4a3728] rounded-md hover:bg-[#4a3728] hover:text-white transition">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default OrderMenu;