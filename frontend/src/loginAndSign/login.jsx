import { Link } from 'react-router-dom';
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try{
      //1.Panggil si kurir fetch ke alamat backend kamu
      const response = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password})
      });

    const data = await response.json();
    if(data.success){
      alert("selamat belanja");
      navigate('/menu')
    }else{
      alert(data.message)
    }

    } catch (error){
      console.error('waduh koneksi ke server gagal,', error);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fcfaf7] px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-3xl font-bold text-[#4a3728] text-center mb-2">Welcome Back</h2>
        <p className="text-gray-500 text-center mb-8">Selamat datang di web coffe sakinah.</p>
        
    
        <form className="space-y-6" onSubmit={handleLogin}>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full px-4 py-3 bg-[#f9f9f9] border border-gray-200 rounded-md focus:ring-2 focus:ring-[#8b5e3c] focus:border-transparent outline-none transition"
              placeholder="name@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-4 py-3 bg-[#f9f9f9] border border-gray-200 rounded-md focus:ring-2 focus:ring-[#8b5e3c] focus:border-transparent outline-none transition"
              placeholder="••••••••"
            />
          </div>
          
          <button type="submit" className="w-full py-3 px-4 bg-[#4a3728] hover:bg-[#36281d] text-white font-semibold rounded-md shadow-md transition-all duration-300">LOGIN</button>
        </form>
        
        <p className="mt-8 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link to="/signup" className="text-[#8b5e3c] font-bold hover:underline">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;