import { HeroLogoLoop } from './HeroLogoLoop';
import { MotionTitle } from './Icons';

export default function Hero() {
  return (
    <section className="home-hero page-container">
      <div className="hero-heading">
        <MotionTitle as="h1" kind="hero" className="hero-title" lines={['Code. Create.', 'Connect.']} firstWordSuffix={<HeroLogoLoop />} />
      </div>
      <div className="hero-intro hero-description">
        <p>We’re Oninova, a design and development team in Skopje. We build websites, online stores, and apps for web and mobile.</p>
        <p>We also build CRM systems, custom business software, and AI tools that handle routine work.</p>
      </div>
    </section>
  );
}
