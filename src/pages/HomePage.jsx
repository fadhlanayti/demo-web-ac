import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import HowItWorks from '../components/HowItWorks';
import BookingForm from '../components/BookingForm';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <HowItWorks />
      <BookingForm />
    </>
  );
}
