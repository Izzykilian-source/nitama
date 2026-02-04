/* eslint-disable no-unused-vars */
import { useState } from 'react';
import { faqData } from '../data';
import { motion, AnimatePresence } from 'framer-motion';

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl text-primary">Common Questions</h2>
            <p className="text-gray-500 mt-4">Hal yang sering ditanyakan sebelum sesi foto.</p>
        </div>

        <div className="space-y-2">
            {faqData.map((item, index) => (
                <div key={index} className="border-b border-gray-100">
                    <button 
                        onClick={() => toggleFaq(index)}
                        className="w-full py-6 flex justify-between items-center text-left focus:outline-none hover:text-accent transition-colors"
                    >
                        <span className="font-display text-lg text-primary">{item.question}</span>
                        <span className={`text-2xl font-light text-accent transition-transform duration-300 ${activeIndex === index ? 'rotate-45' : ''}`}>
                            +
                        </span>
                    </button>
                    
                    <AnimatePresence>
                        {activeIndex === index && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <p className="pb-8 text-gray-500 font-body leading-relaxed text-sm md:text-base">
                                    {item.answer}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;