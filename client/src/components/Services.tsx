import { motion } from 'framer-motion';
import { Heart, Baby, Stethoscope, Pill, Eye, Zap } from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: 'General Practice',
    description: 'Comprehensive primary healthcare services including preventive care, chronic disease management, and acute illness treatment.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Baby,
    title: 'Obstetrics & Gynecology',
    description: 'Specialized care for women\'s health, pregnancy management, and reproductive health services.',
    color: 'from-pink-500 to-rose-600',
  },
  {
    icon: Heart,
    title: 'Preventive Care',
    description: 'Regular health screenings, vaccinations, and health maintenance programs for all ages.',
    color: 'from-red-500 to-rose-600',
  },
  {
    icon: Pill,
    title: 'Medication Management',
    description: 'Expert prescription management and medication counseling for optimal health outcomes.',
    color: 'from-green-500 to-emerald-600',
  },
  {
    icon: Eye,
    title: 'Health Consultations',
    description: 'Professional medical advice and consultations for various health concerns.',
    color: 'from-purple-500 to-violet-600',
  },
  {
    icon: Zap,
    title: 'Emergency Care',
    description: 'Immediate medical attention for urgent health issues and emergencies.',
    color: 'from-yellow-500 to-orange-600',
  },
];

export function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive medical services designed to meet all your healthcare needs
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200"
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                {/* Background gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-teal-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

                {/* Icon with gradient background */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Accent line */}
                <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
