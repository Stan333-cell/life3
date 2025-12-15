import { Check, Star } from 'lucide-react';

export default function Pricing() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const packages = [
    {
      name: 'Basic Clean',
      price: 'Starting at $99',
      time: '1-2 hours',
      popular: false,
      features: [
        'Exterior hand wash & dry',
        'Wheel & tire cleaning',
        'Interior vacuum',
        'Dashboard & console wipe',
        'Window cleaning',
      ],
    },
    {
      name: 'Full Detail',
      price: 'Starting at $199',
      time: '3-4 hours',
      popular: true,
      features: [
        'Everything in Basic Clean',
        'Clay bar treatment',
        'Polish & wax',
        'Deep interior cleaning',
        'Carpet & upholstery shampoo',
        'Leather conditioning',
        'Engine bay cleaning',
      ],
    },
    {
      name: 'Premium Protection',
      price: 'Starting at $399',
      time: '5-6 hours',
      popular: false,
      features: [
        'Everything in Full Detail',
        'Paint correction',
        'Ceramic coating application',
        'Headlight restoration',
        'Complete odor elimination',
        'Trim restoration',
        '6-month protection guarantee',
      ],
    },
  ];

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#121212]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-[#e04a4a] to-[#900d0d] bg-clip-text text-transparent">
          Pricing & Packages
        </h2>
        <p className="text-center text-white/60 text-lg mb-16">
          Transparent pricing, no hidden fees
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`backdrop-blur-xl border rounded-2xl p-8 transition-all duration-300 relative ${
                pkg.popular
                  ? 'bg-gradient-to-br from-[#b81414]/20 to-[#900d0d]/20 border-[#d62f2f] scale-105'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#b81414] text-white px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1 border border-[#d62f2f]">
                  <Star className="w-4 h-4 fill-white" />
                  <span>Most Popular</span>
                </div>
              )}

              <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
              <div className="text-3xl font-bold text-[#e04a4a] mb-1">{pkg.price}</div>
              <div className="text-white/60 text-sm mb-6">⏱ {pkg.time}</div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-[#e04a4a] flex-shrink-0 mt-0.5" />
                    <span className="text-white/80">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => scrollToSection('final-cta')}
                className={`w-full py-3 rounded-lg border transition-all duration-300 font-medium ${
                  pkg.popular
                    ? 'bg-[#b81414] text-white border-[#d62f2f] hover:bg-[#cf2e2e]'
                    : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                }`}
              >
                Book This Package
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-white/60 text-sm mt-8">
          Prices vary based on vehicle size and condition. Contact us for exact quote.
        </p>
      </div>
    </section>
  );
}
