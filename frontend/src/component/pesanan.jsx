import React from 'react';

const OrderPage = ({ cart }) => {
  // Logika menghitung total harga (mengonversi "25k" menjadi angka 25000)
  const totalPayment = cart.reduce((total, item) => {
    const priceNumber = parseInt(item.price) * 1000;
    return total + (priceNumber * item.qty);
  }, 0);

  return (
    <div className="min-h-screen bg-[#fcfaf7] p-4 md:p-10 font-sans">
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        
        {/* Header Halaman */}
        <div className="bg-[#4a3728] p-6 text-white text-center">
          <h2 className="text-xl font-bold tracking-widest uppercase">Detail Pesanan</h2>
        </div>

        <div className="p-8">
          {/* LOGIKA 1: Jika Keranjang Kosong */}
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 font-medium text-lg">
                Maaf, pesanan anda tidak ada
              </p>
            </div>
          ) : (
            /* LOGIKA 2: Jika Ada Pesanan */
            <>
              <div className="space-y-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center border-b border-gray-50 pb-4">
                    <div>
                      <h3 className="font-bold text-[#4a3728] text-lg">{item.name}</h3>
                      <p className="text-sm text-gray-400">Qty: {item.qty}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[#4a3728]">
                        Rp {(parseInt(item.price) * 1000 * item.qty).toLocaleString('id-ID')}
                      </p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-tighter">
                        @{item.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bagian Total Pembayaran */}
              <div className="mt-10 pt-6 border-t-2 border-dashed border-gray-200">
                <div className="flex justify-between items-center text-2xl font-bold text-[#4a3728]">
                  <span>Total</span>
                  <span>Rp {totalPayment.toLocaleString('id-ID')}</span>
                </div>
              </div>

              {/* Tombol Bayar */}
              <button 
                onClick={() => alert("Pesanan Diterima! Silahkan selesaikan pembayaran di kasir.")}
                className="w-full mt-8 bg-[#4a3728] hover:bg-[#36281d] text-white py-4 rounded-xl font-bold text-lg shadow-lg transition duration-300 transform active:scale-95"
              >
                BAYAR SEKARANG
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderPage;