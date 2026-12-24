import TopBar from './components/TopBar';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyUs from './components/WhyUs';
import Services from './components/Services';
import Products from './components/Products';
import WaterTesting from './components/WaterTesting';
import Booking from './components/Booking';
import Promises from './components/Promises';
import Clients from './components/Clients';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useScrollReveal from './hooks/useScrollReveal';

export default function App() {
  useScrollReveal();

  return (
    <div id="top">
      <TopBar />
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <Services />
        <WaterTesting />
        <Products />
        <Booking />
        <Promises />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
