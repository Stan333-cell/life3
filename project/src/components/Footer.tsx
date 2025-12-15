import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-[#e04a4a] to-[#900d0d] bg-clip-text text-transparent mb-4">
              Live Saving Detailing
            </h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Professional mobile car detailing serving Katy and surrounding areas.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#services" className="text-white/60 hover:text-white transition-colors">Interior Detailing</a></li>
              <li><a href="#services" className="text-white/60 hover:text-white transition-colors">Exterior Detailing</a></li>
              <li><a href="#services" className="text-white/60 hover:text-white transition-colors">Ceramic Coating</a></li>
              <li><a href="#services" className="text-white/60 hover:text-white transition-colors">Paint Correction</a></li>
              <li><a href="#services" className="text-white/60 hover:text-white transition-colors">PPF & Tinting</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#e04a4a]" />
                <a href="tel:+13463721546" className="text-white/60 hover:text-white transition-colors">
                  (346) 372-1546
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#e04a4a]" />
                <a href="mailto:info@livesavingdetailing.com" className="text-white/60 hover:text-white transition-colors">
                  info@livesavingdetailing.com
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#e04a4a] mt-1" />
                <span className="text-white/60">Katy & Surrounding Area</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Hours</h4>
            <p className="text-white/60 text-sm mb-4">
              Monday - Sunday<br />
              8:00 AM - 8:00 PM
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#b81414] transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#b81414] transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} Live Saving Detailing. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-white/60 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/60 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
