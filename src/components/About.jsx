const About = () => {
  return (
    <section id="about" className="py-24 bg-cream">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="relative pl-6 pt-6" data-aos="fade-right">
          {/* Decorative Border */}
          <div className="absolute top-0 left-0 w-full h-full border border-accent rounded-sm z-0"></div>
          {/* Image */}
          <img 
            src="https://images.unsplash.com/photo-1554048612-387768052bf7?q=80&w=1000" 
            alt="Photographer" 
            className="relative z-10 w-full h-auto shadow-xl"
          />
        </div>
        
        <div className="md:pl-10" data-aos="fade-left">
          <span className="text-accent text-xs font-bold tracking-[3px] uppercase block mb-3">Behind The Lens</span>
          <h2 className="font-display text-3xl md:text-4xl text-primary mb-6 leading-tight">
            More than just a photographer.<br/>We are storytellers.
          </h2>
          <p className="font-body text-gray-600 mb-6 leading-relaxed">
            Berbasis di jantung pulau Bali, Nitama Memories hadir bukan sekadar untuk menekan tombol shutter. Kami ada untuk menangkap perasaan—tawa lepas saat wisuda, haru biru saat lamaran, atau ketenangan dalam potret diri.
          </p>
          <p className="font-body text-gray-600 mb-8 leading-relaxed">
            Gaya kami natural dan jujur. Kami percaya bahwa foto yang paling indah adalah foto yang diambil saat Anda menjadi diri sendiri.
          </p>
          <a href="#contact" className="px-8 py-3 bg-primary text-white text-xs uppercase tracking-widest hover:bg-transparent hover:text-primary border border-primary transition-all">
            Let's Talk
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;