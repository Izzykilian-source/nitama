/* eslint-disable no-unused-vars */
import { useState } from 'react';
import { portfolioData } from '../data';
import ImageDisplay from '../components/ImageDisplay';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Gallery = () => {
  const [filter, setFilter] = useState("All");
  
  const categories = ["All", ...new Set(portfolioData.map(item => item.category))];

  const filteredData = filter === "All" 
    ? portfolioData 
    : portfolioData.filter(item => item.category === filter);

  // PERUBAHAN DI SINI:
  // Kita cari item yang judulnya "The Graduate" secara spesifik
  const featuredStory = portfolioData.find(item => item.title === "The Graduate") || portfolioData[0];

  return (
    <div className="bg-white min-h-screen">
      
      {/* 1. HEADER: VISUAL MANIFESTO */}
      <div className="pt-40 pb-20 container mx-auto px-6 text-center">
          <span className="text-accent text-xs font-bold tracking-[4px] uppercase block mb-6">The Collection</span>
          <h1 className="font-display text-5xl md:text-7xl text-primary mb-8 leading-tight">
            A Library of <br/> <span className="italic text-gray-400">Fleeting Moments</span>
          </h1>
          <p className="max-w-xl mx-auto text-gray-500 leading-relaxed font-body">
            Setiap gambar di sini adalah bukti bahwa waktu bisa dibekukan. 
            Kami mengkurasi emosi menjadi sebuah karya visual yang abadi.
          </p>
      </div>

      {/* 2. FEATURED STORY (EDITOR'S PICK) */}
      <div className="container mx-auto px-6 mb-32">
        <div className="border-t border-b border-gray-100 py-12">
            <div className="flex justify-between items-end mb-8">
                <span className="text-xs uppercase tracking-widest text-primary font-bold">Editor's Pick</span>
                <span className="text-xs uppercase tracking-widest text-gray-400">{featuredStory.category} — {featuredStory.year}</span>
            </div>
            
            <div className="grid md:grid-cols-12 gap-12 items-center">
                <div className="md:col-span-8 relative group cursor-pointer overflow-hidden">
                    <div className="aspect-[16/9] w-full">
                        <ImageDisplay src={featuredStory.src} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                    </div>
                </div>
                <div className="md:col-span-4">
                    <h2 className="font-display text-4xl text-primary mb-4">{featuredStory.title}</h2>
                    <p className="text-gray-500 leading-relaxed mb-8 text-sm">
                        "Salah satu karya favorit kami tahun ini. Menangkap momen kelulusan dengan wibawa, kebanggaan, dan tone warna yang timeless."
                    </p>
                    <Link to="/contact" className="text-xs uppercase tracking-widest border-b border-primary pb-1 hover:text-accent hover:border-accent transition-colors">
                        Inquire Similar Session
                    </Link>
                </div>
            </div>
        </div>
      </div>

      <div className="container mx-auto px-6">
        
        {/* 3. FILTER NAVIGATION (MINIMALIST) */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-20">
            {categories.map((cat) => (
                <button 
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`text-xs uppercase tracking-[3px] transition-all duration-300 relative group ${
                        filter === cat ? "text-primary font-bold" : "text-gray-400 hover:text-primary"
                    }`}
                >
                    {cat}
                    {/* Dot indicator for active state */}
                    {filter === cat && (
                        <motion.span layoutId="activeDot" className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent rounded-full" />
                    )}
                </button>
            ))}
        </div>

        {/* 4. THE GRID (IMPROVED CARD DESIGN) */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8">
            <AnimatePresence>
                {filteredData.map((item) => (
                    <motion.div 
                        layout
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        viewport={{ once: true }}
                        key={item.id}
                        className="group cursor-pointer flex flex-col h-full"
                    >
                        {/* Image Container */}
                        <div className="relative overflow-hidden aspect-[4/5] mb-6">
                            <ImageDisplay src={item.src} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                            
                            {/* Hover Overlay - Minimalist */}
                            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"></div>
                        </div>

                        {/* Text Content (Always Visible - Editorial Style) */}
                        <div className="flex justify-between items-baseline border-b border-gray-100 pb-4 group-hover:border-accent transition-colors duration-500">
                            <div className="pr-4">
                                <h3 className="font-display text-2xl text-primary mb-1 group-hover:text-accent transition-colors">{item.title}</h3>
                                <p className="text-[10px] uppercase tracking-[2px] text-gray-400">{item.desc}</p>
                            </div>
                            <span className="text-[10px] uppercase font-bold text-primary opacity-30 group-hover:opacity-100 transition-opacity">{item.year}</span>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </motion.div>

        {filteredData.length === 0 && (
            <div className="text-center py-32">
                <p className="font-display text-2xl text-gray-300 italic">Archive empty for this category.</p>
            </div>
        )}

        {/* 5. CINEMATIC BREAK (QUOTE) */}
        <div className="py-32 text-center max-w-3xl mx-auto">
             <span className="text-4xl md:text-6xl text-accent/20 font-display">“</span>
             <h2 className="font-display text-2xl md:text-4xl text-primary leading-relaxed -mt-6">
                Kami tidak memotret apa yang terlihat.<br/>
                Kami memotret apa yang <span className="italic text-accent">terasa</span>.
             </h2>
        </div>

        {/* 6. CALL TO ACTION BANNER (REFINED) */}
        <div className="py-24 border-t border-gray-200 grid md:grid-cols-2 gap-12 items-center">
            <div>
                 <h2 className="font-display text-5xl text-primary mb-6">Your story<br/>starts here.</h2>
                 <p className="text-gray-500 leading-relaxed max-w-md">
                    Jangan biarkan momen berharga Anda memudar. Amankan tanggal sesi Anda dan mari buat karya seni bersama.
                 </p>
            </div>
            <div className="flex md:justify-end items-center gap-6">
                 <div className="text-right hidden md:block">
                    <p className="text-xs uppercase tracking-widest text-gray-400">Next Available Slot</p>
                    <p className="font-display text-xl text-primary">March 2026</p>
                 </div>
                 <Link to="/contact" className="inline-block px-12 py-5 bg-primary text-white text-xs uppercase tracking-[3px] hover:bg-accent transition-colors shadow-lg shadow-primary/20">
                    Book Session
                </Link>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Gallery;