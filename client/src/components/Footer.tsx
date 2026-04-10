import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container py-16">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* About */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">Dr. MH Barry</h3>
            <p className="text-gray-400 leading-relaxed">
              Providing compassionate, professional medical care to the Nelspruit community. Specializing in General Practice and Obstetrics & Gynecology.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#about" className="hover:text-blue-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-blue-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-blue-400 transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-blue-400 transition-colors">
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Contact Us</h3>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-1 text-blue-400 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">Phone</p>
                  <a href="tel:0137457672" className="hover:text-blue-400 transition-colors">
                    013 745 7672
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 text-blue-400 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">Location</p>
                  <p>Nelspruit, Mpumalanga</p>
                  <p>South Africa</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 mt-1 text-blue-400 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">Hours</p>
                  <p>Monday - Friday: 8am - 5pm</p>
                  <p>Saturday: 9am - 1pm</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-800"></div>

      {/* Bottom Footer */}
      <div className="container py-8">
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-400 text-sm">
            © {currentYear} Dr. MH Barry Medical Practice. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500" />
            <span>for better healthcare</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
