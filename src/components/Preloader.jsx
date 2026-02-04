/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulasi loading selama 2 detik (bisa disesuaikan)
    const timer = setTimeout(() => {
      setIsLoading(false);
      
      // Kembalikan scroll bar setelah loading selesai
      document.body.style.overflow = 'auto';
    }, 2000);

    // Kunci scroll saat loading
    document.body.style.overflow = 'hidden';

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-cream"
        >
          <div className="text-center">
            {/* Animasi Logo / Teks */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
              className="mb-4"
            >
              {/* Ganti src dengan logo Anda */}
              <img src="/logo-nitama.png" alt="Loading" className="h-16 w-auto mx-auto" />
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-primary text-[10px] uppercase tracking-[4px]"
            >
              Loading Experience...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;