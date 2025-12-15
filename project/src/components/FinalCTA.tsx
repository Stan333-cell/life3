import { useState } from 'react';
import { Star, Shield, Award, Send } from 'lucide-react';

export default function FinalCTA() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitStatus('success');
      setFormData({ name: '', phone: '', email: '', service: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="final-cta" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#121212]">
      <div className="max-w-5xl mx-auto">
        <div className="backdrop-blur-xl bg-gradient-to-br from-[#b81414]/10 to-[#900d0d]/10 border border-[#d62f2f]/30 rounded-3xl p-8 sm:p-12">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-[#e04a4a] to-[#900d0d] bg-clip-text text-transparent">
              Ready to Love Your Car Again?
            </h2>
            <p className="text-white/70 text-lg mb-8">
              Limited availability — we focus on quality, not volume.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/90 mb-8">
              <div className="flex items-center space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#e04a4a] text-[#e04a4a]" />
                  ))}
                </div>
                <span className="text-sm">5.0 Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-[#e04a4a]" />
                <span className="text-sm">Fully Insured</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-[#e04a4a]" />
                <span className="text-sm">Satisfaction Guaranteed</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">Get Your Quote</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#e04a4a] transition-colors"
                />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#e04a4a] transition-colors"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#e04a4a] transition-colors"
                />
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-[#e04a4a] transition-colors"
                >
                  <option value="" disabled>Select Service</option>
                  <option value="basic">Basic Clean</option>
                  <option value="full">Full Detail</option>
                  <option value="premium">Premium Protection</option>
                  <option value="custom">Custom Service</option>
                </select>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your vehicle and needs"
                  rows={3}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#e04a4a] transition-colors resize-none"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#b81414] text-white py-4 rounded-lg border border-[#d62f2f] hover:bg-[#cf2e2e] transition-all duration-300 font-medium flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Get Instant Quote</span>
                    </>
                  )}
                </button>
                {submitStatus === 'success' && (
                  <p className="text-green-400 text-sm text-center">
                    Thank you! We'll contact you shortly.
                  </p>
                )}
                {submitStatus === 'error' && (
                  <p className="text-red-400 text-sm text-center">
                    Something went wrong. Please call us directly.
                  </p>
                )}
              </form>
            </div>

            <div className="space-y-6">
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Or Call Directly</h3>
                <a
                  href="tel:+13463721546"
                  className="text-3xl font-bold text-[#e04a4a] hover:text-[#cf2e2e] transition-colors"
                >
                  (346) 372-1546
                </a>
                <p className="text-white/60 mt-2 text-sm">
                  Available 7 days a week<br />
                  8:00 AM - 8:00 PM
                </p>
              </div>

              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-white mb-2">Our Guarantee</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  If you're not impressed with our work, we'll make it right — no questions asked. Your satisfaction is guaranteed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
