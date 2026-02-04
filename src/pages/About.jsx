/* eslint-disable no-unused-vars */
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const About = () => {
  // Data Filosofi Studio
  const values = [
    {
      title: "Unscripted",
      desc: "Kami anti pose kaku. Momen terbaik lahir saat Anda lupa bahwa kamera sedang merekam."
    },
    {
      title: "True Tone",
      desc: "Editing warna yang setia pada realitas, namun dipoles dengan sentuhan sinematik yang hangat dan abadi."
    },
    {
      title: "Local Soul",
      desc: "Lahir di Singaraja, kami tahu sudut-sudut Bali yang belum terjamah turis, memberikan latar cerita yang unik."
    }
  ];

  return (
    <div className="bg-cream min-h-screen">
      
      {/* 1. HERO SECTION (PARALLAX FEEL) */}
      <div className="h-[70vh] w-full relative overflow-hidden">
        <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
            src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?q=80&w=2000&auto=format&fit=crop" 
            alt="Photographer Workflow" 
            className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-primary/30 flex items-center justify-center">
            <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="font-display text-6xl md:text-8xl text-white italic tracking-wide"
            >
                The Story
            </motion.h1>
        </div>
      </div>

      {/* 2. THE MANIFESTO (FLOATING CARD) */}
      <div className="container mx-auto px-6 relative z-10 -mt-32 mb-32">
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto bg-white p-10 md:p-20 shadow-2xl border-t-4 border-accent"
        >
            <span className="text-accent text-xs font-bold tracking-[4px] uppercase block mb-8 text-center">Our Philosophy</span>
            
            <h2 className="font-display text-3xl md:text-4xl text-center text-primary leading-relaxed mb-12">
                "We don't just take pictures. We create a <span className="italic text-accent">visual legacy</span> for your future self."
            </h2>

            <div className="grid md:grid-cols-2 gap-12 font-body text-gray-500 leading-relaxed text-sm md:text-base text-justify">
                <p>
                    Nitama Memories lahir dari keinginan sederhana: <strong>melawan lupa</strong>. Di tengah dunia yang serba cepat, kami ingin menekan tombol jeda pada momen-momen kelulusan, pernikahan, dan masa muda Anda yang berharga.
                </p>
                <p>
                    Kami bukan sekadar operator kamera. Kami adalah <em>storyteller</em> yang menggunakan cahaya Bali sebagai tinta. Fokus kami bukan pada seberapa sempurna pose Anda, tapi seberapa jujur emosi yang terpancar di mata Anda.
                </p>
            </div>
            
            <div className="mt-12 flex justify-center">
                 <img src="/logo-nitama.png" alt="Signature" className="h-16 opacity-30 grayscale" />
            </div>
        </motion.div>
      </div>

      {/* 3. CORE VALUES (3 COLUMNS) */}
      <div className="container mx-auto px-6 py-20 border-t border-gray-200">
          <div className="grid md:grid-cols-3 gap-12 text-center">
              {values.map((val, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.2, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="group"
                  >
                      <span className="font-display text-5xl text-gray-200 block mb-4 group-hover:text-accent transition-colors duration-500">0{idx + 1}</span>
                      <h3 className="font-display text-2xl text-primary mb-3">{val.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">{val.desc}</p>
                  </motion.div>
              ))}
          </div>
      </div>

      {/* 4. THE ARTIST SECTION (SPLIT LAYOUT) */}
      <div className="bg-white py-32">
          <div className="container mx-auto px-6">
              <div className="grid md:grid-cols-2 gap-16 items-center">
                  {/* Image with Frame Effect */}
                  <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                      <div className="absolute top-4 left-4 w-full h-full border border-primary/20 z-0"></div>
                      
                      {/* --- GAMBAR DIPERBAIKI (LINK BARU) --- */}
                      <img 
                        src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=1000&auto=format&fit=crop" 
                        alt="Behind the scenes camera setup" 
                        className="relative z-10 w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                      />
                      
                  </motion.div>

                  {/* Text Content */}
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                  >
                      <span className="text-accent text-xs font-bold tracking-[3px] uppercase block mb-4">The Craft</span>
                      <h2 className="font-display text-4xl md:text-5xl text-primary mb-6">Obsessed with<br/>Details.</h2>
                      <p className="text-gray-600 mb-6 leading-relaxed">
                          Fotografi bagi kami adalah 50% teknis dan 50% koneksi. Kami menghabiskan waktu untuk mengenal Anda sebelum sesi dimulai, memastikan Anda merasa nyaman menjadi diri sendiri.
                      </p>
                      <p className="text-gray-600 mb-8 leading-relaxed">
                          Dari pemilihan lokasi di Singaraja yang tersembunyi hingga kurasi *wardrobe*, kami hadir untuk memastikan setiap elemen visual mendukung cerita Anda.
                      </p>

                      <div className="flex gap-8 border-t border-gray-100 pt-8">
                          <div>
                              <span className="block font-display text-3xl text-primary">5+</span>
                              <span className="text-xs uppercase tracking-widest text-gray-400">Years Exp.</span>
                          </div>
                          <div>
                              <span className="block font-display text-3xl text-primary">500+</span>
                              <span className="text-xs uppercase tracking-widest text-gray-400">Stories Told</span>
                          </div>
                      </div>
                  </motion.div>
              </div>
          </div>
      </div>



    </div>
  );
};

export default About;