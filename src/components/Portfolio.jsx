const portfolioItems = [
  { src: "https://images.unsplash.com/photo-1621600411688-4be93cd68504?q=80&w=800", cat: "Graduation", title: "The Achievement" },
  { src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800", cat: "Outdoor", title: "Natural Light" },
  { src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=800", cat: "Timeless", title: "Black & White" },
  { src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=800", cat: "Personal", title: "Canggu Session" },
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800", cat: "Moments", title: "Intimate Wedding" },
  { src: "https://images.unsplash.com/photo-1623091411315-6911181e149f?q=80&w=800", cat: "Details", title: "Graduation Day" },
  { src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800", cat: "Atmosphere", title: "Kintamani" },
  { src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800", cat: "Details", title: "The Rings" },
  { src: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=800", cat: "Studio", title: "Classic Portrait" },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-accent text-xs font-bold tracking-[3px] uppercase block mb-3">Visual Diary</span>
          <h2 className="font-display text-4xl md:text-5xl text-primary">Selected Works</h2>
        </div>

        {/* MASONRY GRID TAILWIND */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {portfolioItems.map((item, index) => (
            <div 
              key={index} 
              className="relative group overflow-hidden break-inside-avoid"
              data-aos="fade-up"
            >
              <img 
                src={item.src} 
                alt={item.title} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center items-center text-white">
                <h4 className="font-display text-2xl translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.cat}</h4>
                <span className="text-xs uppercase tracking-widest mt-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <a href="https://instagram.com/nitama.memories" target="_blank" className="inline-block border-b border-primary pb-1 text-xs uppercase tracking-widest hover:text-accent hover:border-accent transition-colors">
            View Archive on Instagram
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;