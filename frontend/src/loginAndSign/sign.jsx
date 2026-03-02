import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SignUp = () => {
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    if(password !== confirmPassword){
      alert("Password dan confirm tidak sama!")
      return;
    }
    try{
      const response = await fetch('http://localhost:5000/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ fullname, email, password})
      });

      const data = await response.json()

    if(data.success){
      alert('Selamat akun berhasil di buat');
      navigate("/login");
    }else{
      alert(data.message)
    }

    }catch(error){
      console.error('Waduh koneksi ke server gagal', error)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fcfaf7] px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-3xl font-bold text-[#4a3728] text-center mb-2">Join Our Cafe</h2>
        <p className="text-gray-500 text-center mb-8">Create an account to start ordering.</p>
        
        <form className="space-y-4" onSubmit={handleSignup}>
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input 
              type="text" 
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              className="mt-1 block w-full px-4 py-2 bg-[#f9f9f9] border border-gray-200 rounded-md focus:ring-2 focus:ring-[#8b5e3c] outline-none"
              placeholder="Your Name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e => setEmail(e.target.value))}
              className="mt-1 block w-full px-4 py-2 bg-[#f9f9f9] border border-gray-200 rounded-md focus:ring-2 focus:ring-[#8b5e3c] outline-none"
              placeholder="email@cafe.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-4 py-2 bg-[#f9f9f9] border border-gray-200 rounded-md focus:ring-2 focus:ring-[#8b5e3c] outline-none"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
            <input 
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="mt-1 block w-full px-4 py-2 bg-[#f9f9f9] border border-gray-200 rounded-md focus:ring-2 focus:ring-[#8b5e3c] outline-none"
              placeholder="••••••••"
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full mt-4 py-3 px-4 bg-[#8b5e3c] hover:bg-[#6f4a30] text-white font-semibold rounded-md shadow-md transition-all duration-300"
          >
            Create Account
          </button>
        </form>
        
        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-[#4a3728] font-bold hover:underline">Log In</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;