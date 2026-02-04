import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = isHome && !isScrolled 
    ? 'bg-transparent text-white' 
    : 'bg-white text-primary shadow-sm';

  // Pastikan file logo-nitama.png ada di folder public
  const logoSrc = '/logo-nitama.png'; 

  return (
    <header 
        className={`fixed w-full z-50 transition-all duration-300 ${navClass} ${
            isScrolled ? 'py-4' : 'py-6'
        }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        
        {/* LOGO AREA - Standar & Rapi */}
        <Link to="/" className="flex items-center gap-3 z-50 group">
            <img 
                src={logoSrc} 
                alt="Nitama Logo" 
                // Ukuran: h-12 (48px) saat di atas, h-10 (40px) saat scroll
                className={`w-auto object-contain transition-all duration-300 ${
                    isScrolled ? 'h-10' : 'h-12'
                }`} 
            />
            <span className={`font-display font-bold text-xl tracking-tight transition-all duration-300 ${
                 isScrolled ? 'text-lg' : 'text-xl'
            }`}>
                nitama.memories
            </span>
        </Link>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex gap-8 items-center">
          {['Home', 'Gallery', 'About', 'Contact'].map((item) => (
            <Link 
              key={item} 
              to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
              className="relative text-xs uppercase tracking-[2px] font-medium hover:text-accent transition-colors group"
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
          
          <Link 
            to="/contact" 
            className={`px-6 py-2 border text-[0.7rem] uppercase tracking-widest transition-all duration-300 ${
                isHome && !isScrolled 
                ? 'border-white text-white hover:bg-white hover:text-primary' 
                : 'border-primary text-primary hover:bg-primary hover:text-white'
            }`}
          >
            Book Now
          </Link>
        </nav>

        {/* MOBILE BURGER */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden z-50 flex flex-col gap-1.5 p-2">
          <span className={`block w-6 h-0.5 bg-current transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-current transition-opacity duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-current transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>

        {/* MOBILE MENU */}
        <div className={`fixed inset-0 bg-white text-primary flex flex-col items-center justify-center gap-8 md:hidden transition-all duration-500 ${
            isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}>
            {['Home', 'Gallery','Investment', 'About', 'Contact'].map((item) => (
                <Link 
                    key={item} 
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
                    className="text-2xl font-display italic"
                    onClick={() => setIsOpen(false)}
                >
                    {item}
                </Link>
            ))}
        </div>
      </div>
    </header>
  );
};

export default Navbar;