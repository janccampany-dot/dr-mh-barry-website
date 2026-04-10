import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Heart, Stethoscope } from 'lucide-react';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 overflow-hidden pt-20 pb-20">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

      <div className="container relative z-10">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left content */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="space-y-4">
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold"
                variants={itemVariants}
              >
                <Heart className="w-4 h-4" />
                Trusted Medical Care
              </motion.div>

              <motion.h1
                className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight"
                variants={itemVariants}
              >
                Your Health,
                <span className="block bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                  Our Priority
                </span>
              </motion.h1>

              <motion.p
                className="text-xl text-gray-600 leading-relaxed"
                variants={itemVariants}
              >
                Dr. MH Barry provides comprehensive medical care with expertise in General Practice and Obstetrics & Gynecology. Serving the Nelspruit community with compassion and excellence.
              </motion.p>
            </div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-4"
              variants={itemVariants}
            >
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white group"
                onClick={() => {
                  const element = document.getElementById('booking');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Book Appointment
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                onClick={() => {
                  const element = document.getElementById('services');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Learn More
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-6 pt-8"
              variants={itemVariants}
            >
              <div className="space-y-2">
                <p className="text-3xl font-bold text-blue-600">20+</p>
                <p className="text-sm text-gray-600">Years Experience</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-teal-600">5000+</p>
                <p className="text-sm text-gray-600">Patients Served</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-cyan-600">24/7</p>
                <p className="text-sm text-gray-600">Emergency Care</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Doctor illustration */}
          <motion.div
            className="relative h-96 lg:h-full min-h-96"
            variants={itemVariants}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-teal-400 rounded-3xl opacity-10"></div>
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-teal-500/20 rounded-3xl backdrop-blur-xl border border-white/20 flex items-center justify-center"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="text-center space-y-4">
                <Stethoscope className="w-24 h-24 text-blue-600 mx-auto animate-pulse" />
                <p className="text-2xl font-bold text-gray-900">Dr. MH Barry</p>
                <p className="text-gray-600">GP & OB-GYN Specialist</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
