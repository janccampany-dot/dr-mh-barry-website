import { motion } from 'framer-motion';
import { CheckCircle, Award, Users, Heart } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: Award,
      title: 'Highly Qualified',
      description: 'Medical degree and specialized training in GP and OB-GYN',
    },
    {
      icon: Users,
      title: 'Patient-Centered',
      description: 'Personalized care tailored to individual patient needs',
    },
    {
      icon: Heart,
      title: 'Compassionate Care',
      description: 'Treating every patient with empathy and respect',
    },
    {
      icon: CheckCircle,
      title: 'Proven Track Record',
      description: '20+ years of successful medical practice',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                About Dr. MH Barry
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Dr. MH Barry is a dedicated medical professional serving the Nelspruit community with compassion and expertise. With over 20 years of experience in both General Practice and Obstetrics & Gynecology, Dr. Barry has established a reputation as a trusted healthcare provider.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-gray-600 leading-relaxed">
                Located in Nelspruit, Mpumalanga, the practice provides comprehensive medical services to patients of all ages. Dr. Barry's approach combines modern medical knowledge with a patient-first philosophy, ensuring every individual receives the highest standard of care.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Whether you need routine check-ups, specialized women's health services, or emergency medical attention, Dr. Barry's practice is equipped to provide professional, compassionate care.
              </p>
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg">
              <h3 className="font-bold text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="text-lg font-semibold text-blue-600">013 745 7672</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Location</p>
                  <p className="text-lg font-semibold text-gray-900">Nelspruit, Mpumalanga, South Africa</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right side - Features */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-100 mb-4">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
