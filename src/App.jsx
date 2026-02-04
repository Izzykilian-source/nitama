import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

// LAYOUT COMPONENTS
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Preloader from './components/Preloader';

// PAGES
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import Investment from './pages/Investment'; // Halaman Investment (Harga)

// FUNGSI UTILITAS: Reset Scroll saat pindah halaman
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="antialiased font-body text-primary bg-cream min-h-screen flex flex-col">
      
      {/* 1. LOADING SCREEN (Muncul saat website direfresh/dibuka) */}
      <Preloader />
      
      {/* 2. UTILITY (Reset Scroll) */}
      <ScrollToTop />

      {/* 3. NAVIGATION BAR */}
      <Navbar />
      
      {/* 4. MAIN CONTENT (Halaman berubah-ubah disini) */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/investment" element={<Investment />} /> {/* Rute Baru */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Fallback jika halaman tidak ditemukan (Opsional, bisa diarahkan ke Home) */}
          <Route path="*" element={<div className="h-screen flex items-center justify-center">404 - Page Not Found</div>} />
        </Routes>
      </main>

      {/* 5. FOOTER */}
      <Footer />
      
    </div>
  );
}

export default App;