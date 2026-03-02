import React from 'react';

const OurStoryPage = () => {
  return (
    <div className="min-h-screen bg-[#fcfaf7] font-sans pb-20">
      
      {/* 1. Header Halaman */}
      <div className="bg-[#4a3728] text-[#fcfaf7] py-20 px-6 text-center shadow-lg">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 italic">The Journey of BrewSpace</h1>
        <p className="text-[#d4a373] tracking-[0.2em] uppercase text-sm font-medium">Crafting Community, One Cup at a Time</p>
      </div>

      {/* 2. Bagian Konten Utama */}
      <div className="max-w-6xl mx-auto px-6 mt-16 md:mt-24 space-y-16 md:space-y-24">
        
        {/* Visi dan Misi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 space-y-6">
            <h2 className="text-3xl font-serif font-bold text-[#4a3728]">Our Humble Beginnings</h2>
            <p className="text-gray-600 leading-relaxed">
              Founded in 2021, BrewSpace was born from a simple passion: to create a space where great coffee meets a welcoming community. We believe that every cup tells a story, and we wanted to share our story with you. From our first small shop to our current location, we've always focused on quality and connection.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to serve meticulously crafted coffee and delicious food in an inspiring environment, fostering meaningful conversations and a sense of belonging for everyone who walks through our doors.
            </p>
          </div>
          <div className="order-1 md:order-2">
            <img 
              src="https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&h=400" 
              alt="Kafe kami yang ramah" 
              className="w-full h-auto object-cover rounded-2xl shadow-xl"
            />
          </div>
        </div>

        {/* Nilai-Nilai Kami */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center pt-16 border-t-2 border-dashed border-gray-200">
          {[
            { title: "Quality First", desc: "We are committed to sourcing only the finest beans and ingredients, ensuring every sip and bite is exceptional." },
            { title: "Community Focused", desc: "Our space is designed for people. We strive to create an inclusive and supportive community for all." },
            { title: "Sustainability", desc: "We are dedicated to eco-friendly practices, from compostable cups to responsible sourcing." },
          ].map((item, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-[#4a3728] mb-4">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Bergabung dengan Kami */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&h=400" 
              alt="Halaman dalam kafe" 
              className="w-full h-auto object-cover rounded-2xl shadow-xl"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-[#4a3728]">Join Our Coffee Story</h2>
            <p className="text-gray-600 leading-relaxed">
              We invite you to experience the BrewSpace difference. Whether you're a long-time regular or a first-time visitor, you're a part of our continuing journey. Discover your new favorite coffee, make a friend, or just relax in our welcoming space. We can't wait to serve you.
            </p>
            <button className="px-8 py-3 bg-[#4a3728] text-white font-semibold rounded-md shadow-md hover:bg-[#36281d] transition duration-300">
              Visit Us Today
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};

export default OurStoryPage;