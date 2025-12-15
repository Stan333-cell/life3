import { Sparkles, Car, Package, Layers } from 'lucide-react';

export default function Services() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      icon: Sparkles,
      title: 'Interior Deep Clean',
      problem: 'Stains, odors, pet hair',
      description: 'Complete interior restoration including carpet shampooing, leather conditioning, and odor elimination.',
    },
    {
      icon: Car,
      title: 'Exterior Detail & Protection',
      problem: 'Dull paint, water spots',
      description: 'Hand wash, clay bar treatment, polish, and wax for maximum shine and protection.',
    },
    {
      icon: Package,
      title: 'Full Detail Packages',
      problem: 'Best for resale or maintenance',
      description: 'Complete inside and out transformation. Perfect for maintaining your investment.',
    },
    {
      icon: Layers,
      title: 'Paint Correction & Ceramic Coating',
      problem: 'For serious car owners',
      description: 'Professional-grade paint correction, ceramic coating, PPF, and tinting services.',
    },
  ];

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#121212]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-[#e04a4a] to-[#900d0d] bg-clip-text text-transparent">
          What Does Your Car Need?
        </h2>
        <p className="text-center text-white/60 text-lg mb-16">Choose the service that fits your needs</p>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-[#b81414]/20 rounded-xl group-hover:bg-[#b81414]/30 transition-colors duration-300">
                      <Icon className="w-7 h-7 text-[#e04a4a]" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                    <p className="text-[#e04a4a] text-sm font-medium mb-3">({service.problem})</p>
                  </div>
                </div>
                <p className="text-white/70 leading-relaxed mb-6">{service.description}</p>
                <button
                  onClick={() => scrollToSection('pricing')}
                  className="text-[#e04a4a] hover:text-[#cf2e2e] font-medium transition-colors duration-300"
                >
                  Learn More →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
