const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-primary/40 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=2070&auto=format&fit=crop" 
          alt="Hero Background" 
          className="w-full h-full object-cover animate-pulse-slow"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-4xl px-6" data-aos="fade-up" data-aos-duration="1200">
        <h1 className="font-display text-5xl md:text-7xl text-white mb-6 leading-tight italic">
          Framing Memories Into<br/>
          <span className="not-italic">Timeless Portraits</span>
        </h1>
        <p className="font-body text-white/90 text-lg md:text-xl font-light tracking-wide mb-10 max-w-2xl mx-auto">
          Based in Bali. Capturing Graduation, Love, and Life's Unscripted Moments.
        </p>
        <a 
          href="#portfolio" 
          className="inline-block px-10 py-4 border border-white text-white text-xs uppercase tracking-[3px] hover:bg-white hover:text-primary transition-all duration-300"
        >
          View Work
        </a>
      </div>
    </section>
  );
};

export default Hero;