import { Clock, Award, MapPin, User, CheckCircle } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: Clock,
      title: 'Full Time Per Vehicle',
      description: 'We block full time per vehicle — no rushed jobs, just perfection.',
    },
    {
      icon: Award,
      title: 'Professional-Grade Products',
      description: 'Only premium, professional-grade products for lasting results.',
    },
    {
      icon: MapPin,
      title: 'Mobile Service',
      description: 'We come to you — your home, office, or anywhere convenient.',
    },
    {
      icon: User,
      title: 'Owner-Operated',
      description: 'Not a random crew — experienced owner oversees every detail.',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#121212]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-[#e04a4a] to-[#900d0d] bg-clip-text text-transparent">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#b81414]/20 rounded-full mb-4">
                  <Icon className="w-8 h-8 text-[#e04a4a]" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{reason.title}</h3>
                <p className="text-white/70 leading-relaxed">{reason.description}</p>
              </div>
            );
          })}
        </div>

        <div className="max-w-3xl mx-auto backdrop-blur-xl bg-gradient-to-br from-[#b81414]/10 to-[#900d0d]/10 border border-[#d62f2f]/30 rounded-2xl p-8 sm:p-10">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <CheckCircle className="w-8 h-8 text-[#e04a4a]" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-3">Our Promise</h3>
              <p className="text-white/80 text-lg leading-relaxed">
                If you're not impressed, we'll fix it — no awkward conversations. Your satisfaction is our guarantee.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
