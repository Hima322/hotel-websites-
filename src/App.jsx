import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import About from './components/About';
import Rooms from './components/Rooms';
import MarriageLawn from './components/MarriageLawn';
import Amenities from './components/Amenities';
import Booking from './components/Booking';
import Gallery from './components/Gallery';
import Owner from './components/Owner';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <StatsBar />
      <About />
      <Rooms />
      <MarriageLawn />
      <Amenities />
      <Booking />
      <Gallery />
      <Owner />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
