/* eslint-disable no-unused-vars */
import { useState } from 'react';
import Faq from '../components/Faq';
import { motion } from 'framer-motion';

const Contact = () => {
  // State untuk menangani input form agar bisa dikirim ke WhatsApp
  const [formData, setFormData] = useState({
    name: '',
    type: 'Wedding', // Default
    date: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Fungsi untuk membuat link WhatsApp otomatis rapi
  const handleWhatsApp = (e) => {
    e.preventDefault();
    const { name, type, date, message } = formData;
    
    // Format pesan:
    const text = `Halo Nitama Memories, perkenalkan saya *${name}*.\n\nSaya tertarik untuk sesi foto *${type}*.\nRencana tanggal: *${date || 'Belum ditentukan'}*.\n\nDetail/Pertanyaan: ${message}`;
    
    // Buka WhatsApp
    window.open(`https://wa.me/6288972345140?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="bg-cream min-h-screen">
      
      {/* 1. HEADER SECTION */}
      <div className="pt-32 pb-10 container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="border-b border-primary/20 pb-10"
          >
              <h1 className="font-display text-5xl md:text-7xl text-primary mb-4">Inquire.</h1>
              <p className="text-gray-500 max-w-xl text-lg font-light">
                  Mulai percakapan. Kami membatasi jumlah komisi setiap tahun untuk menjaga kualitas dan perhatian penuh pada setiap klien.
              </p>
          </motion.div>
      </div>

      {/* 2. MAIN CONTENT (SPLIT LAYOUT) */}
      <div className="container mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-12 gap-16">
            
            {/* LEFT: THE FORM (CLEAN & MINIMALIST) */}
            <div className="md:col-span-7">
                <form onSubmit={handleWhatsApp} className="space-y-10 mt-8">
                    
                    {/* Input Group: Name */}
                    <div className="group">
                        <label className="block text-xs uppercase tracking-[2px] text-gray-400 mb-2 group-focus-within:text-accent transition-colors">Your Name</label>
                        <input 
                            type="text" 
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full bg-transparent border-b border-gray-300 py-3 text-xl text-primary focus:outline-none focus:border-accent transition-colors font-display" 
                            placeholder="Siapa nama Anda?" 
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-10">
                        {/* Input Group: Session Type */}
                        <div className="group">
                            <label className="block text-xs uppercase tracking-[2px] text-gray-400 mb-2 group-focus-within:text-accent transition-colors">Session Type</label>
                            <div className="relative">
                                <select 
                                    name="type"
                                    value={formData.type}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-b border-gray-300 py-3 text-lg text-primary focus:outline-none focus:border-accent transition-colors appearance-none cursor-pointer"
                                >
                                    <option>Wedding Coverage</option>
                                    <option>Pre-Wedding / Engagement</option>
                                    <option>Graduation Editorial</option>
                                    <option>Personal Branding</option>
                                    <option>Family Session</option>
                                </select>
                                {/* Custom Arrow */}
                                <span className="absolute right-0 top-4 pointer-events-none text-xs text-gray-400">▼</span>
                            </div>
                        </div>

                        {/* Input Group: Date */}
                        <div className="group">
                            <label className="block text-xs uppercase tracking-[2px] text-gray-400 mb-2 group-focus-within:text-accent transition-colors">Event Date</label>
                            <input 
                                type="date" 
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                className="w-full bg-transparent border-b border-gray-300 py-3 text-lg text-primary focus:outline-none focus:border-accent transition-colors font-body uppercase text-gray-600" 
                            />
                        </div>
                    </div>

                    {/* Input Group: Message */}
                    <div className="group">
                        <label className="block text-xs uppercase tracking-[2px] text-gray-400 mb-2 group-focus-within:text-accent transition-colors">The Vision</label>
                        <textarea 
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows="2" 
                            className="w-full bg-transparent border-b border-gray-300 py-3 text-lg text-primary focus:outline-none focus:border-accent transition-colors resize-none" 
                            placeholder="Ceritakan sedikit tentang rencana atau konsep yang Anda inginkan..."
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-6">
                        <button 
                            type="submit"
                            className="w-full md:w-auto px-12 py-5 bg-primary text-white text-xs uppercase tracking-[3px] hover:bg-accent transition-all duration-300 shadow-xl shadow-primary/10 flex items-center justify-center gap-3"
                        >
                            Start Consultation <span>→</span>
                        </button>
                        <p className="text-[10px] text-gray-400 mt-4 uppercase tracking-wider">
                            *Reply time: Within 24 Hours via WhatsApp
                        </p>
                    </div>
                </form>
            </div>

            {/* RIGHT: CONTACT INFO & VISUAL (EDITORIAL STYLE) */}
            <div className="md:col-span-5 relative">
                <div className="sticky top-32">
                    {/* Artistic Image */}
                    <div className="aspect-[4/5] w-full overflow-hidden mb-8 relative">
                         <img 
                            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1000&auto=format&fit=crop" 
                            alt="Contact Visual" 
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                         />
                         <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm p-4 pr-8 border-l-2 border-accent">
                             <p className="font-display text-xl text-primary">Singaraja Studio</p>
                             <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Bali, Indonesia</p>
                         </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h4 className="font-bold text-primary text-xs uppercase tracking-[2px] mb-3">Reach Us</h4>
                            <p className="text-gray-500 text-sm leading-relaxed hover:text-accent transition-colors cursor-pointer">hello@nitama.com</p>
                            <p className="text-gray-500 text-sm leading-relaxed">+62 889-7234-5140</p>
                        </div>
                        <div>
                             <h4 className="font-bold text-primary text-xs uppercase tracking-[2px] mb-3">Hours</h4>
                             <p className="text-gray-500 text-sm leading-relaxed">Mon - Sat</p>
                             <p className="text-gray-500 text-sm leading-relaxed">09:00 - 17:00 WITA</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
      </div>

      {/* 3. FAQ SECTION */}
      <Faq />
      
    </div>
  );
};

export default Contact;