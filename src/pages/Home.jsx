/* eslint-disable no-unused-vars */
import { Link } from 'react-router-dom';
import { portfolioData, servicesData } from '../data';
import ImageDisplay from '../components/ImageDisplay';
import Testimonials from '../components/Testimonials';
import { motion } from 'framer-motion';

const Home = () => {
  // Data Workflow (Bisa dipindah ke data.js, tapi disini juga oke)
  const workflowSteps = [
    {
      num: "01",
      title: "The Connection",
      desc: "Diskusi santai via WhatsApp atau kopi darat. Kami ingin mengenal karakter Anda, bukan sekadar tanggal acara."
    },
    {
      num: "02",
      title: "The Session",
      desc: "Tanpa pose kaku. Kami mengarahkan interaksi natural, membiarkan momen terjadi, dan menangkapnya dengan artistik."
    },
    {
      num: "03",
      title: "The Legacy",
      desc: "Proses kurasi dan editing 'True Tone'. Foto Anda dikirim melalui galeri online pribadi yang elegan dalam 14 hari."
    }
  ];

  return (
    <div className="w-full">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
            <motion.img 
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
                src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2070&auto=format&fit=crop" 
                alt="Bali Atmosphere" 
                className="w-full h-full object-cover brightness-[0.6]" 
            />
        </div>

        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
            <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="font-display text-5xl md:text-7xl lg:text-8xl text-white italic mb-6 leading-tight"
            >
                Unscripted <br/> <span className="not-italic">Memories</span>
            </motion.h1>
            
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="font-body text-white/90 text-sm md:text-base tracking-[3px] uppercase mb-12 max-w-lg"
            >
                Timeless Photography Studio based in Bali
            </motion.p>
            
            <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 1, delay: 0.8 }}
            >
                <Link to="/gallery" className="px-10 py-4 border border-white text-white text-xs uppercase tracking-widest hover:bg-white hover:text-primary transition-all duration-500">
                    Explore Gallery
                </Link>
            </motion.div>
        </div>
      </section>

      {/* 2. INTRODUCTION */}
      <section className="py-24 md:py-32 bg-cream">
        <div className="container mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5 relative">
                 <div className="aspect-[3/4] overflow-hidden">
                    <img 
                        src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop" 
                        alt="Camera Workflow" 
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                    />
                 </div>
                 <div className="absolute -bottom-10 -right-10 hidden md:block">
                     <span className="font-display text-9xl text-accent/10">Est.24</span>
                 </div>
            </div>
            <div className="md:col-span-1"></div>
            <div className="md:col-span-6">
                <span className="text-accent text-xs font-bold tracking-[3px] uppercase block mb-6">Who We Are</span>
                <h2 className="font-display text-4xl md:text-5xl text-primary mb-8 leading-tight">
                    We believe photographs should tell the truth.
                </h2>
                <p className="font-body text-gray-600 mb-6 leading-relaxed text-lg">
                    Di Nitama Memories, kami menghindari pose yang kaku. Kami mencari "celah" di antara pose—tawa yang tidak ditahan, tatapan mata yang jujur, dan angin Bali yang meniup rambut Anda.
                </p>
                <Link to="/about" className="inline-block border-b border-primary pb-1 text-xs uppercase tracking-widest hover:text-accent hover:border-accent transition-colors mt-4">
                    Read Our Philosophy
                </Link>
            </div>
        </div>
      </section>

      {/* [BARU] 3. THE EXPERIENCE (WORKFLOW) */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-12 gap-12">
                <div className="md:col-span-4">
                    <span className="text-accent text-xs font-bold tracking-[3px] uppercase block mb-4">The Process</span>
                    <h2 className="font-display text-4xl mb-6">Effortless<br/>Experience.</h2>
                    <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                        Kami merancang proses yang sederhana agar Anda bisa fokus menikmati momen, biarkan kami yang mengurus sisanya.
                    </p>
                </div>
                <div className="md:col-span-8 grid md:grid-cols-3 gap-8">
                    {workflowSteps.map((step) => (
                        <div key={step.num} className="border-t border-white/20 pt-6 group hover:border-accent transition-colors duration-500">
                            <span className="font-display text-3xl text-white/20 mb-4 block group-hover:text-accent transition-colors">{step.num}</span>
                            <h3 className="font-display text-xl mb-3">{step.title}</h3>
                            <p className="text-white/60 text-sm leading-relaxed">
                                {step.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </section>

      {/* 4. CURATED SERVICES */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
            <div className="text-center mb-20">
                <h2 className="font-display text-4xl md:text-5xl text-primary">Curated Services</h2>
            </div>
            
            <div className="max-w-4xl mx-auto grid gap-12">
                {servicesData.map((service) => (
                    <div key={service.id} className="group border-t border-gray-200 pt-10 grid md:grid-cols-12 gap-6 hover:bg-gray-50 transition-colors p-4 rounded-sm cursor-default">
                        <div className="md:col-span-2">
                            <span className="font-display text-3xl text-gray-300 italic group-hover:text-accent transition-colors">{service.id}</span>
                        </div>
                        <div className="md:col-span-4">
                            <h3 className="font-display text-2xl text-primary mb-2">{service.title}</h3>
                            <span className="text-xs uppercase tracking-widest text-accent font-medium">{service.price}</span>
                        </div>
                        <div className="md:col-span-6">
                            <p className="font-body text-gray-500 text-sm leading-relaxed">{service.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="text-center mt-16">
                 <Link to="/contact" className="px-10 py-4 bg-primary text-white text-xs uppercase tracking-widest hover:bg-accent transition-colors">
                    Book a Session
                </Link>
            </div>
        </div>
      </section>

      {/* [BARU] 5. CINEMATIC BREAK (QUOTE) */}
      <section className="relative py-32 md:py-48 bg-fixed bg-center bg-cover overflow-hidden" 
         style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1511285560982-1356c11d4606?q=80&w=2000")' }}>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="container mx-auto px-6 relative z-10 text-center">
              <h2 className="font-display text-4xl md:text-6xl text-white italic leading-tight mb-6">
                  "Photography is the <br/> pause button of life."
              </h2>
              <p className="text-white/80 tracking-[3px] uppercase text-xs">Capturing the unseen</p>
          </div>
      </section>

      {/* 6. FEATURED WORKS */}
      <section className="py-24 bg-cream overflow-hidden">
        <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
             <h2 className="font-display text-4xl text-primary">Latest Stories</h2>
             <Link to="/gallery" className="text-xs uppercase tracking-widest border-b border-transparent hover:border-primary transition-all">View Full Gallery</Link>
        </div>
        
        <div className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible px-6 md:px-0 container mx-auto pb-8 snap-x">
             {portfolioData.slice(0,3).map((item) => (
                 <div key={item.id} className="min-w-[85vw] md:min-w-0 snap-center">
                     <div className="aspect-[4/5] overflow-hidden mb-4 relative group">
                        <ImageDisplay src={item.src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                     </div>
                     <h3 className="font-display text-xl">{item.title}</h3>
                     <p className="text-xs uppercase tracking-widest text-gray-500 mt-1">{item.category}</p>
                 </div>
             ))}
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <Testimonials />

    </div>
  );
};

export default Home;