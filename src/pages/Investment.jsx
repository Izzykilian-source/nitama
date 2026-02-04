/* eslint-disable no-unused-vars */
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Investment = () => {
  const packages = [
    {
      name: "The Essential",
      price: "1.500K",
      desc: "Perfect for graduation or personal portraits.",
      details: [
        "1 Hour Session",
        "1 Location (Studio/Outdoor)",
        "25 Edited High-Res Photos",
        "Online Private Gallery",
        "Personal Usage Rights"
      ]
    },
    {
      name: "The Signature",
      price: "3.500K",
      desc: "Our most popular choice for couples & engagement.",
      details: [
        "3 Hours Session",
        "2 Locations",
        "60 Edited High-Res Photos",
        "Directing & Moodboard",
        "Wooden Box & Prints (4R)",
        "Commercial Usage Rights"
      ],
      featured: true // Biar menonjol
    },
    {
      name: "The Legacy",
      price: "7.500K",
      desc: "Full coverage for intimate weddings or events.",
      details: [
        "6 Hours Coverage",
        "Unlimited Locations",
        "150+ Edited High-Res Photos",
        "1 Minute Cinematic Highlight Video",
        "Premium Leather Album (20x30)",
        "All RAW Files Included"
      ]
    }
  ];

  return (
    <div className="bg-cream min-h-screen pt-32 pb-20">
      
      {/* Header */}
      <div className="container mx-auto px-6 text-center mb-16">
        <span className="text-accent text-xs font-bold tracking-[3px] uppercase block mb-4">Investment</span>
        <h1 className="font-display text-4xl md:text-6xl text-primary mb-6">Value Your Memories</h1>
        <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
          Foto bukan sekadar kertas, melainkan tiket untuk kembali ke masa lalu. 
          Investasi ini adalah untuk diri Anda di masa depan.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 items-center">
            {packages.map((pkg, idx) => (
                <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.2, duration: 0.5 }}
                    viewport={{ once: true }}
                    className={`relative p-8 md:p-12 border ${pkg.featured ? 'bg-primary text-white border-primary shadow-2xl scale-105 z-10' : 'bg-white text-primary border-gray-200'}`}
                >
                    {pkg.featured && (
                        <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-white text-[10px] uppercase tracking-[2px] px-4 py-1 rounded-full">
                            Most Loved
                        </span>
                    )}
                    
                    <h3 className="font-display text-2xl mb-2">{pkg.name}</h3>
                    <div className="flex items-baseline gap-1 mb-6">
                        <span className="text-sm opacity-60">IDR</span>
                        <span className="text-4xl font-display">{pkg.price}</span>
                    </div>
                    <p className={`text-sm mb-8 leading-relaxed ${pkg.featured ? 'text-white/70' : 'text-gray-500'}`}>
                        {pkg.desc}
                    </p>

                    <ul className="space-y-4 mb-10">
                        {pkg.details.map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-sm">
                                <span className={`w-1.5 h-1.5 rounded-full ${pkg.featured ? 'bg-accent' : 'bg-gray-300'}`}></span>
                                <span className={pkg.featured ? 'text-white/90' : 'text-gray-600'}>{item}</span>
                            </li>
                        ))}
                    </ul>

                    <Link 
                        to="/contact" 
                        className={`block w-full text-center py-4 text-xs uppercase tracking-[3px] border transition-all duration-300 ${
                            pkg.featured 
                            ? 'bg-white text-primary border-white hover:bg-accent hover:text-white hover:border-accent' 
                            : 'bg-transparent text-primary border-primary hover:bg-primary hover:text-white'
                        }`}
                    >
                        Choose Plan
                    </Link>
                </motion.div>
            ))}
        </div>
        
        <p className="text-center text-xs text-gray-400 mt-12 uppercase tracking-widest">
            *Custom packages available upon request
        </p>
      </div>

    </div>
  );
};

export default Investment;