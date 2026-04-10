import { Helmet } from 'react-helmet-async';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { Testimonials } from '@/components/Testimonials';
import { BookingForm } from '@/components/BookingForm';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Dr. MH Barry - General Practitioner & OB-GYN | Nelspruit</title>
        <meta
          name="description"
          content="Dr. MH Barry provides comprehensive medical care in Nelspruit, Mpumalanga. Specializing in General Practice and Obstetrics & Gynecology with 20+ years of experience."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Helmet>

      <Navigation />
      
      <main className="pt-20">
        <section id="home">
          <Hero />
        </section>
        
        <About />
        <Services />
        <Testimonials />
        <BookingForm />
      </main>

      <Footer />
    </>
  );
}
