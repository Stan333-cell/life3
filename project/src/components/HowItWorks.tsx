import { Calendar, MapPin, Sparkles } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: Calendar,
      number: '01',
      title: 'Book Online or Call',
      description: 'Choose your service and pick a time that works for you.',
    },
    {
      icon: MapPin,
      number: '02',
      title: 'We Come to You',
      description: 'Our mobile unit arrives at your location fully equipped.',
    },
    {
      icon: Sparkles,
      number: '03',
      title: 'Drive a Like-New Car',
      description: 'Relax while we transform your vehicle to showroom condition.',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#121212]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-[#e04a4a] to-[#900d0d] bg-clip-text text-transparent">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-[#e04a4a] to-[#900d0d] -translate-x-1/2" />
                )}
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 text-center relative z-10">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#b81414] to-[#900d0d] rounded-full mb-6 shadow-lg">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-[#e04a4a] text-sm font-bold mb-3">{step.number}</div>
                  <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-white/70 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
