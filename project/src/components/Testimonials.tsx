import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      text: "My SUV looked brand new. Way better than expected.",
      name: 'Mark',
      vehicle: 'Toyota 4Runner',
      location: 'Katy',
    },
    {
      text: "Professional, on time, and the results were absolutely incredible. Best detailing service I've used.",
      name: 'Sarah',
      vehicle: 'BMW X5',
      location: 'Cinco Ranch',
    },
    {
      text: "They removed stains I thought were permanent. My car interior is pristine now!",
      name: 'James',
      vehicle: 'Honda Accord',
      location: 'Richmond',
    },
    {
      text: "The ceramic coating is amazing. Water just beads right off. Worth every penny.",
      name: 'Michael',
      vehicle: 'Tesla Model 3',
      location: 'Katy',
    },
    {
      text: "Mobile service is so convenient. They came to my office and my car was ready when I left work.",
      name: 'Lisa',
      vehicle: 'Mercedes GLC',
      location: 'Fulshear',
    },
    {
      text: "Owner-operated makes a huge difference. You can tell they genuinely care about quality.",
      name: 'David',
      vehicle: 'Chevrolet Silverado',
      location: 'Brookshire',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#121212]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 bg-gradient-to-r from-[#e04a4a] to-[#900d0d] bg-clip-text text-transparent">
          What Our Clients Say
        </h2>
        <div className="flex justify-center items-center space-x-2 mb-16">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-[#e04a4a] text-[#e04a4a]" />
            ))}
          </div>
          <span className="text-white/80 font-medium">5.0 on Google</span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 relative"
            >
              <Quote className="w-10 h-10 text-[#e04a4a]/20 absolute top-4 right-4" />
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#e04a4a] text-[#e04a4a]" />
                ))}
              </div>
              <p className="text-white/80 leading-relaxed mb-4 italic">"{testimonial.text}"</p>
              <div className="border-t border-white/10 pt-4">
                <p className="text-white font-semibold">{testimonial.name}</p>
                <p className="text-white/60 text-sm">
                  {testimonial.vehicle} • {testimonial.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
