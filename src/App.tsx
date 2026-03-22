import { useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Specialties } from './components/Specialties';
import { Services } from './components/Services';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { WhatsappFloat } from './components/WhatsappFloat';
import { Location } from './components/Location';
import { Contact } from './components/Contact';
import { Testimonials } from './components/Testimonials';
import './styles/global.css'

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Specialties />
        <Services />
        <About />
        <Testimonials />
        <Location />
        <Contact />
      </main>
      <Footer />
      <WhatsappFloat />
    </>
  );
}

export default App;