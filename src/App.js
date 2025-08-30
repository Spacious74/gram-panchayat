import './App.css';
import Navbar from './sections/Navbar/Navbar';
import HeroSection from './sections/Hero/Hero';
import About from './sections/About/About';
import Gallery from './sections/Gallery/Gallery';
import NewsSection from './sections/News/News';
import { Members } from './sections/Members/Members';
import Contact from './sections/Contact/Contact';
import Footer from './sections/Footer/Footer';

function App() {

  let panchayatName = 'Longewala'

  return (
    <>
      <Navbar panchayatName={panchayatName} />
      <HeroSection/>
      <About/>
      <Gallery/>
      <NewsSection/>
      <Members/>
      <Contact/>
      <Footer/>
    </>
  );
}

export default App;
