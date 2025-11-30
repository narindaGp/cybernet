import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-900">
      
      {/* 1. NAVBAR */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md border-b z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          
          {/* BAGIAN LOGO & TEKS */}
          <div className="flex items-center gap-3">
            {/* Panggil Logo Di Sini */}
            <Image 
              src="cyberakses.svg"       // Karena di folder public, cukup panggil slash + nama file
              alt="Logo Cyber Akses"
              width={75}            // Tentukan lebar (dalam pixel)
              height={75}           // Tentukan tinggi
              className="w-10 h-auto" // Class Tailwind untuk mengatur ukuran responsif
            />
            
            <div className="font-bold text-2xl tracking-tighter">
              CYBER<span className="text-orange-500">AKSES</span>
            </div>
          </div>

          <button className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-orange-500 transition">
            Hubungi Kami
          </button>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="pt-32 pb-20 px-6 max-w-6xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
          Internet Stabil <span className="text-orange-500">Tanpa Ribet.</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Layanan internet provider premium yang simpel. Satu paket terbaik untuk produktivitas Anda di <b>Bali</b> dan <b>Malang</b>.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-orange-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-orange-600 transition shadow-lg hover:shadow-orange-500/30">
            Cek Ketersediaan
          </button>
          
        </div>
      </section>

      {/* 3. THE ONE PACKAGE */}
      <section className="py-20 bg-gray-50 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Satu Paket. Segalanya Ada.</h2>
          
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-orange-500 relative transform hover:scale-105 transition duration-300">
            <div className="bg-orange-500 text-white py-2 font-bold uppercase tracking-widest text-sm">
              Most Popular Choice
            </div>
            <div className="p-10">
              <h3 className="text-2xl text-gray-500 font-medium mb-2">Cyber Unlimited</h3>
              <div className="flex justify-center items-baseline my-8">
                <span className="text-5xl font-extrabold mr-2">Rp 166.500</span>
                <span className="text-gray-500">/bulan</span>
              </div>
              
              <ul className="space-y-4 text-left max-w-sm mx-auto mb-10 text-gray-600">
                <li className="flex items-center">
                  <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Kecepatan up to <b>50 Mbps</b>
                </li>
                <li className="flex items-center">
                  <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Tanpa FUP (Benar-benar Unlimited)
                </li>
                <li className="flex items-center">
                  <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Gratis Modem & Instalasi
                </li>
                <li className="flex items-center">
                  <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Support Prioritas 24 Jam
                </li>
              </ul>

              <button className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold text-xl hover:bg-gray-800 transition">
                Pilih Paket Ini
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LOCATIONS & CONTACT */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">Jangkauan & Kontak Kami</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Card Bali */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
            <h3 className="text-2xl font-bold mb-4 flex items-center">
              📍 Area Bali
            </h3>
            <p className="text-gray-600 mb-4">
              Melayani area Denpasar, Kuta, Seminyak, dan sekitarnya.
            </p>
            <div className="text-sm text-gray-500 space-y-2">
              <p><b>Alamat:</b> Jl. Raya Puputan No. 123, Renon, Denpasar.</p>
              <p><b>Telp:</b> (0361) 123-4567</p>
            </div>
          </div>

          {/* Card Malang */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
            <h3 className="text-2xl font-bold mb-4 flex items-center">
              📍 Area Malang
            </h3>
            <p className="text-gray-600 mb-4">
              Melayani area Kota Malang, Batu, dan sekitarnya.
            </p>
            <div className="text-sm text-gray-500 space-y-2">
              <p><b>Alamat:</b> Jl. Ijen Boulevard No. 88, Malang.</p>
              <p><b>Telp:</b> (0341) 987-6543</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <footer className="bg-gray-900 text-white py-10 text-center">
        <p className="opacity-50">© 2024 Cyber Akses Indonesia. All rights reserved.</p>
      </footer>

    </div>
  );
}
