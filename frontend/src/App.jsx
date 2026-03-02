import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from "./loginAndSign/login";
import SignUp from "./loginAndSign/sign";
import Navbar from "./navbar/navbar";
import OrderMenu from "./component/menu";
import OrderPage from "./component/pesanan";
import OurStoryPage from './component/ourStory';

function App() {
  // Simpan data keranjang di sini agar tidak hilang saat pindah halaman
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    const exist = cart.find((x) => x.id === item.id);
    if (exist) {
      setCart(cart.map((x) => x.id === item.id ? { ...exist, qty: exist.qty + 1 } : x));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const totalItems = cart.reduce((total, item) => total + item.qty, 0);

  return (
    <Router>
      <Routes>
        {/* Halaman Awal langsung ke Login */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        
        {/* Halaman Menu (Ada Navbar dan Daftar Kopi) */}
        <Route 
          path="/menu" 
          element={
            <>
              <Navbar totalItems={totalItems} />
              <OrderMenu addToCart={addToCart} />
            </>
          } 
        />

        {/* Halaman Pesanan (Tempat Pembayaran) */}
        <Route
         path="/pesanan" 
         element={
         <>
         <Navbar totalItems={totalItems} />
         <OrderPage cart={cart} />
         </>
         } />

         {/*Halaman ourStory*/}
         <Route
         path="/ourstory"
         element={
          <>
          <Navbar totalItems={totalItems} />
          <OurStoryPage />
          </>
         } />

      </Routes>
    </Router>
  );
}

export default App;