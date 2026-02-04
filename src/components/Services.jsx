const services = [
  { id: '01', title: 'Graduation Stories', desc: 'Lebih dari sekadar toga. Kami merekam rasa bangga dan tawa lega transisi masa depan.' },
  { id: '02', title: 'Love & Kinship', desc: 'Momen intim pasangan atau keluarga. Tanpa pose kaku, hanya interaksi natural.' },
  { id: '03', title: 'Portraiture', desc: 'Sesi potret personal untuk merayakan dirimu. Editorial look untuk personal branding.' },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-accent text-xs font-bold tracking-[3px] uppercase block mb-3">Our Approach</span>
          <h2 className="font-display text-4xl md:text-5xl text-primary">The Offerings</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="border-t border-gray-300 pt-8 hover:-translate-y-2 transition-transform duration-500 group"
              data-aos="fade-up"
              data-aos-delay={service.id * 100}
            >
              <span className="font-display text-5xl text-accent/30 block mb-6 italic group-hover:text-accent transition-colors">
                {service.id}
              </span>
              <h3 className="font-display text-2xl mb-4 text-primary">{service.title}</h3>
              <p className="font-body text-gray-600 text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;