import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* Navbar di atas */}
      <nav className="bg-red-600 text-white p-4 shadow-md sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wider hover:scale-110 transition-transform duration-300 cursor-pointer">BUKALAPAK</h1>
          <div className="space-x-6 font-semibold hidden md:block">
            <a href="#layanan" className="hover:text-yellow-300 transition-colors duration-300">Layanan</a>
            <a href="#promo" className="hover:text-yellow-300 transition-colors duration-300">Promo</a>
            <a href="#kontak" className="hover:text-yellow-300 transition-colors duration-300">Kontak</a>
          </div>
        </div>
      </nav>

      {/* Bagian Paling Atas (Hero Section) */}
      <section className="bg-red-500 text-white py-20 px-4 overflow-hidden">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-5xl font-extrabold mb-6 leading-tight hover:scale-105 transition-transform duration-500">Belanja Murah, Aman, dan Nyaman Cuma di Bukalapak</h2>
          <p className="text-lg mb-8">Penuhi semua kebutuhan harianmu sampai investasi masa depan dengan harga paling jujur dan promo melimpah tiap harinyaa.</p>
          <div className="space-x-4 flex justify-center">
            <button className="bg-white text-red-600 font-bold py-3 px-8 rounded-full shadow-lg transform hover:-translate-y-1 hover:scale-105 hover:bg-gray-100 transition-all duration-300 active:scale-95">Mulai Belanja</button>
            <button className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full transform hover:-translate-y-1 hover:scale-105 hover:bg-white hover:text-red-600 transition-all duration-300 active:scale-95">Daftar Mitra</button>
          </div>
        </div>
      </section>

      {/* Bagian Layanan / Kotak Kotak */}
      <section id="layanan" className="py-20 px-4 container mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-800">Kenapa Harus Bukalapak?</h3>
          <p className="text-gray-500 mt-2">Banyak banget untungnyaa buat pembeli sama pelapak</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="group bg-white p-6 rounded-xl shadow-md border border-gray-100 transform hover:-translate-y-3 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer">
            <div className="text-4xl mb-4 group-hover:animate-bounce">🏪</div>
            <h4 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-red-600 transition-colors">Mitra Bukalapak</h4>
            <p className="text-gray-600">Punya warung? Gabungin aja jadi mitra biar jualan makin laris, bisa jualan pulsa, token listrik, sampe kirim uang dengan gampang.</p>
          </div>
          
          <div className="group bg-white p-6 rounded-xl shadow-md border border-gray-100 transform hover:-translate-y-3 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer">
            <div className="text-4xl mb-4 group-hover:animate-bounce">🥇</div>
            <h4 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-red-600 transition-colors">BukaEmas</h4>
            <p className="text-gray-600">Mulai investasi masa depan kamu dengan nabung emas digital yang aman banget, bisa dicetak fisik juga kapan aja kamu mau.</p>
          </div>
          
          <div className="group bg-white p-6 rounded-xl shadow-md border border-gray-100 transform hover:-translate-y-3 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer">
            <div className="text-4xl mb-4 group-hover:animate-bounce">🚚</div>
            <h4 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-red-600 transition-colors">Bebas Ongkir</h4>
            <p className="text-gray-600">Belanja puas tanpa pusing mikirin biaya kirim. Nikmatin gratis ongkir ke seluruh pelosok Indonesia tiap kali kamu checkout barang incaranmu.</p>
          </div>

        </div>
      </section>

      {/* Bagian Promo Spesial */}
      <section id="promo" className="bg-red-50 py-16 px-4">
        <div className="container mx-auto">
          <div className="bg-red-600 rounded-2xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
            <div className="max-w-xl mb-6 md:mb-0">
              <h3 className="text-3xl font-extrabold mb-4">Promo Waktu Indonesia Belanja!</h3>
              <p className="text-lg">Dapetin cashback sampai 50% trus ada tambahan diskon gila gilaan khusus buat produk elektronik sama fashion minggu ini. Jangan sampe kehabisan.</p>
            </div>
            <div>
              <button className="bg-yellow-400 text-gray-900 font-bold py-4 px-10 rounded-xl shadow-lg hover:bg-yellow-300 transition-colors text-lg animate-bounce hover:animate-none active:scale-95">Cek Promonyaa Sekarang</button>
            </div>
          </div>
        </div>
      </section>

      {/* Bagian Footer */}
      <footer id="kontak" className="bg-gray-900 text-gray-400 py-12 px-4 text-center md:text-left">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="hover:text-gray-300 transition-colors duration-300">
            <h4 className="text-white text-xl font-bold mb-4">Bukalapak</h4>
            <p className="mb-2">Gedung Metropolitan Tower Lantai 22</p>
            <p className="mb-2">Jl. R.A. Kartini Kav. 14, Cilandak, Jakarta Selatan</p>
            <p>DKI Jakarta 12430</p>
          </div>
          <div className="hover:text-gray-300 transition-colors duration-300">
            <h4 className="text-white text-xl font-bold mb-4">Layanan Pelanggan</h4>
            <p className="mb-2">Bantuan 24/7 di BukaBantuan</p>
            <p className="mb-2">Email: cs@bukalapak.com</p>
            <p>Telepon: 021-5081-3333</p>
          </div>
          <div className="hover:text-gray-300 transition-colors duration-300">
            <h4 className="text-white text-xl font-bold mb-4">Ikuti Kami</h4>
            <p className="mb-2 cursor-pointer hover:text-white">Instagram: @bukalapak</p>
            <p className="mb-2 cursor-pointer hover:text-white">Twitter: @bukalapak</p>
            <p className="cursor-pointer hover:text-white">Facebook: Bukalapak</p>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-6 text-center">
          <p>&copy; 2026 PT Bukalapak.com Tbk. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}