import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';
import { Calendar, Clock, Phone, Mail, User, FileText } from 'lucide-react';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';

export function BookingForm() {
  const [formData, setFormData] = useState({
    patient_name: '',
    phone: '',
    email: '',
    reason_for_visit: '',
    preferred_date: '',
    preferred_time: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate form data
      if (!formData.patient_name || !formData.phone || !formData.email || !formData.reason_for_visit || !formData.preferred_date || !formData.preferred_time) {
        toast.error('Please fill in all fields');
        setLoading(false);
        return;
      }

      // Check if supabase is configured
      if (!supabase) {
        toast.error('Booking system is not configured. Please contact the clinic directly at 013 745 7672');
        setLoading(false);
        return;
      }

      // Insert appointment into Supabase
      const { data, error } = await supabase
        .from('appointments')
        .insert([
          {
            id: uuidv4(),
            patient_name: formData.patient_name,
            phone: formData.phone,
            email: formData.email,
            reason_for_visit: formData.reason_for_visit,
            preferred_date: formData.preferred_date,
            preferred_time: formData.preferred_time,
            status: 'pending',
            created_at: new Date().toISOString(),
          },
        ]);

      if (error) {
        console.error('Supabase error:', error);
        toast.error('Failed to book appointment. Please try again or call 013 745 7672.');
        return;
      }

      toast.success('Appointment booked successfully! We will contact you soon to confirm.');
      
      // Reset form
      setFormData({
        patient_name: '',
        phone: '',
        email: '',
        reason_for_visit: '',
        preferred_date: '',
        preferred_time: '',
      });
    } catch (error) {
      console.error('Error:', error);
      toast.error('An error occurred. Please try again or call 013 745 7672.');
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="booking" className="py-20 bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Book Your Appointment
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Schedule your visit with Dr. MH Barry. Fill out the form below and we'll confirm your appointment.
          </p>
        </motion.div>

        <motion.div
          className="max-w-2xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Patient Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  <User className="inline w-4 h-4 mr-2" />
                  Full Name
                </label>
                <input
                  type="text"
                  name="patient_name"
                  value={formData.patient_name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="input-field"
                  required
                />
              </div>

              {/* Email and Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    <Mail className="inline w-4 h-4 mr-2" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    <Phone className="inline w-4 h-4 mr-2" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="013 745 7672"
                    className="input-field"
                    required
                  />
                </div>
              </div>

              {/* Reason for Visit */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  <FileText className="inline w-4 h-4 mr-2" />
                  Reason for Visit
                </label>
                <textarea
                  name="reason_for_visit"
                  value={formData.reason_for_visit}
                  onChange={handleChange}
                  placeholder="Describe your reason for the appointment"
                  className="input-field resize-none h-32"
                  required
                />
              </div>

              {/* Date and Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    <Calendar className="inline w-4 h-4 mr-2" />
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    name="preferred_date"
                    value={formData.preferred_date}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    <Clock className="inline w-4 h-4 mr-2" />
                    Preferred Time
                  </label>
                  <input
                    type="time"
                    name="preferred_time"
                    value={formData.preferred_time}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3"
                disabled={loading}
              >
                {loading ? 'Booking...' : 'Book Appointment'}
              </Button>

              <p className="text-center text-sm text-gray-600">
                We'll contact you shortly to confirm your appointment. For urgent matters, call 013 745 7672.
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
