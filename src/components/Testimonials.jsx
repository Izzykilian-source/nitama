import { testimonialsData } from '../data';

const Testimonials = () => {
  return (
    <section className="py-24 bg-primary text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
            <span className="text-accent text-xs font-bold tracking-[3px] uppercase block mb-4">Kind Words</span>
            <h2 className="font-display text-3xl md:text-5xl">Client Stories</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            {testimonialsData.map((item) => (
                <div key={item.id} className="bg-white/5 p-8 border border-white/10 hover:border-accent transition-colors duration-300 rounded-sm">
                    <div className="mb-6 text-accent text-4xl font-display">“</div>
                    <p className="font-body text-gray-300 mb-6 leading-relaxed italic text-sm md:text-base">
                        "{item.text}"
                    </p>
                    <div className="mt-auto">
                        <h4 className="font-display text-lg text-white">{item.name}</h4>
                        <span className="text-xs uppercase tracking-widest text-gray-500">{item.role}</span>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;