import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import SecondSection from '../components/SecondSection';
import ThirdSection from '../components/ThirdSection';
import FourthSection from '../components/FourthSection';
import Footer from '../components/Footer';
import '../styles/home.css';

export default function HomePage() {
  return (
    <div className="page-shell">
      <Navigation />
      <main className="home-main" id="main-content" tabIndex={-1}>
        <Hero />
        <SecondSection />
        <ThirdSection />
        <FourthSection />
      </main>
      <Footer />
    </div>
  );
}
