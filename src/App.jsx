import SideNav from './components/SideNav/SideNav';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Experience from './components/Experience/Experience';
import Education from './components/Education/Education';
import Blog from './components/Blog/Blog';
import Share from './components/Share/Share';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

export default function App() {
  return (
    <>
      <SideNav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Blog />
        <Share />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
