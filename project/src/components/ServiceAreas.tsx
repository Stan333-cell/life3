import { MapPin } from 'lucide-react';

export default function ServiceAreas() {
  const areas = [
    'Katy',
    'Cinco Ranch',
    'Richmond',
    'Fulshear',
    'Brookshire',
    'Cypress',
    'Sugar Land',
    'Missouri City',
    'Rosenberg',
    'Sealy',
    'West Houston',
    'Memorial',
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#121212]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-[#e04a4a] to-[#900d0d] bg-clip-text text-transparent">
          Service Areas
        </h2>
        <p className="text-center text-white/70 text-lg mb-12">
          Proudly serving drivers across Katy and surrounding areas
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {areas.map((area, index) => (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-300 flex items-center space-x-3"
            >
              <MapPin className="w-5 h-5 text-[#e04a4a] flex-shrink-0" />
              <span className="text-white font-medium">{area}</span>
            </div>
          ))}
        </div>

        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d221094.83641583457!2d-95.90826254999999!3d29.785604400000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640d5f26c8f2f7f%3A0x7c1f0e7d7e1f1c1f!2sKaty%2C%20TX!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Service Area Map"
          />
        </div>

        <p className="text-center text-white/60 text-sm mt-8">
          Don't see your area? <a href="tel:+13463721546" className="text-[#e04a4a] hover:text-[#cf2e2e] transition-colors">Call us</a> to check if we can serve you!
        </p>
      </div>
    </section>
  );
}
