import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        
        {/* TOP SECTION: Grid Layout */}
        <div className="grid md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
            
            {/* COLUMN 1: BRAND */}
            <div className="md:col-span-1">
                <img src="/logo-nitama.png" alt="Nitama Logo" className="h-12 brightness-0 invert mb-6" /> {/* Logo jadi putih */}
                <p className="text-white/60 text-sm leading-relaxed">
                    Menangkap emosi yang jujur dalam bingkai yang abadi. Studio potret editorial berbasis di Bali Utara.
                </p>
            </div>

            {/* COLUMN 2: SITEMAP */}
            <div>
                <h4 className="font-display text-lg mb-6">Explore</h4>
                <ul className="space-y-4 text-sm text-white/60">
                    <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                    <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
                    <li><Link to="/investment" className="hover:text-white transition-colors">Investment</Link></li>
                    <li><Link to="/about" className="hover:text-white transition-colors">The Story</Link></li>
                </ul>
            </div>

            {/* COLUMN 3: STUDIO */}
            <div>
                <h4 className="font-display text-lg mb-6">Visit Us</h4>
                <address className="not-italic text-sm text-white/60 space-y-4">
                    <p>Jalan Teleng No. 1,<br/>Banyuasri, Singaraja,<br/>Bali 81116</p>
                    <p>Mon - Sat: 09.00 - 17.00</p>
                </address>
            </div>

            {/* COLUMN 4: SOCIAL & CONTACT */}
            <div>
                <h4 className="font-display text-lg mb-6">Connect</h4>
                <ul className="space-y-4 text-sm text-white/60">
                    <li>
                        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                            Instagram <span>↗</span>
                        </a>
                    </li>
                    <li>
                        <a href="https://wa.me/6288972345140" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                            WhatsApp <span>↗</span>
                        </a>
                    </li>
                    <li>
                        <a href="mailto:hello@nitama.com" className="hover:text-white transition-colors">
                            hello@nitama.com
                        </a>
                    </li>
                </ul>
            </div>
        </div>

        {/* BOTTOM SECTION: Copyright */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 uppercase tracking-widest">
            <p>&copy; {new Date().getFullYear()} Nitama Memories. All Rights Reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
                <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
            </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;