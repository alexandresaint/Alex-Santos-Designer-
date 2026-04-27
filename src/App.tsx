import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import CarouselPricing from './components/CarouselPricing';
import Packages from './components/Packages';
import BudgetForm from './components/BudgetForm';
import Footer from './components/Footer';
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from '@vercel/speed-insights/react';
// import Testimonials from './components/Testimonials';

export default function App() {
  return (
    <div>
      <Header />
      <Hero />
      <About /> 
      <Services />
      <Portfolio />
      {/* <Testimonials /> */} 
      <CarouselPricing />
      <Packages />
      <BudgetForm />
      <Footer />
      <Analytics />
      <SpeedInsights />
    </div>
  );
}