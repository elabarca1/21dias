
import React from 'react';
import Header from './components/Header.tsx';
import Benefits from './components/Benefits.tsx';
import WorkshopDetails from './components/WorkshopDetails.tsx';
import Guide from './components/Guide.tsx';
import Phases from './components/Phases.tsx';
import Testimonials from './components/Testimonials.tsx';
import FAQ from './components/FAQ.tsx';
import CTASection from './components/CTASection.tsx';
import Footer from './components/Footer.tsx';

function App() {
  return (
    <div className="antialiased">
      <Header />
      <main>
        <Benefits />
        <WorkshopDetails />
        <Guide />
        <Phases />
        <Testimonials />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
