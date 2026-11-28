import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import oninovaIcon from '../assets/images/oninova-icon.svg';
import strategyImage from '../assets/insights/product-strategy.webp';
import designImage from '../assets/insights/design-development.webp';
import yougoImage from '../assets/insights/yougo-esim.webp';
import { ArrowIcon, MotionTitle, PlusIcon } from './Icons';
import '../styles/clients-motion.css';

const logos = Object.entries(import.meta.glob('../assets/clients-logo/*', { eager: true, query: '?url', import: 'default' })).map(([path, src]) => {
  const filename = path.split('/').pop();
  const name = filename === 'sphise-white-logo.png' ? 'Sphise' : filename.replace(/\.(svg|png)$/i, '').replace(/[-_]/g, ' ').replace(/ logo$/i, '');
  return { src, name };
});

function ClientLogos() {
  const rowRef = useRef(null);
  const [cycle, setCycle] = useState(0);
  const [columnCount, setColumnCount] = useState(() => window.innerWidth < 768 ? 3 : window.innerWidth < 1280 ? 5 : 6);
  const logoColumns = Array.from({ length: columnCount }, (_, columnIndex) => logos.filter((_, index) => index % columnCount === columnIndex));
  useEffect(() => {
    const resize = () => setColumnCount(window.innerWidth < 768 ? 3 : window.innerWidth < 1280 ? 5 : 6);
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let started = false;
    let timer = null;
    const syncRotation = () => {
      if (timer !== null) window.clearInterval(timer);
      timer = null;
      if (started && !reduced.matches) timer = window.setInterval(() => setCycle((value) => value + 1), 4000);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .5) return;
      started = true;
      observer.disconnect();
      syncRotation();
    }, { threshold: .5 });
    observer.observe(row);
    reduced.addEventListener('change', syncRotation);
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', syncRotation);
      if (timer !== null) window.clearInterval(timer);
    };
  }, []);

  return <div ref={rowRef} className="client-logo-motion">
    <div className="client-logo-rotator">
      {logoColumns.map((column, columnIndex) => {
        const activeIndex = cycle % column.length;
        return <div className="client-logo-column" key={columnIndex}>
          {column.map((logo, logoIndex) => <div
            className={`rotating-client-logo${logoIndex === activeIndex ? ' is-active' : ''}`}
            key={logo.src}
            aria-hidden={logoIndex !== activeIndex}
            style={{ transform: `translateY(-${100 * activeIndex}%)`, '--client-stagger': `${240 * columnIndex}ms` }}
          ><img src={logo.src} alt={logo.name} loading="eager" fetchPriority="low" /></div>)}
        </div>;
      })}
    </div>
    <div className="client-logo-static client-logo-grid">{logos.map((logo) => <div className="client-logo" key={logo.src}><img src={logo.src} alt={logo.name} loading="lazy" /></div>)}</div>
  </div>;
}

const questions = [
  ['What can you build for us?', 'We build websites, online stores, apps, and tools for managing customers, stock, and orders. We also build AI assistants that can sort requests and pull information from documents.'],
  ['Can you take a project from idea to launch?', 'Yes. The same team can plan, design, and build it, then help with updates after launch.'],
  ['How do we get started?', 'Tell us what you’re working on and where you need help. We’ll talk through what makes sense to do first.'],
  ['Do you work with teams remotely?', 'Yes. We’re based in Skopje, North Macedonia, and work with clients remotely.'],
];
const insights = [
  { title: 'What to build first', text: 'Decide what goes into the first release and what can wait.', image: strategyImage, tag: 'Product strategy', to: '/services#product-strategy' },
  { title: 'From design to development', text: 'We design the screens and build the software behind them.', image: designImage, tag: 'Design & development', to: '/services#software-development' },
  { title: 'Branding YouGo eSIM for travelers', text: 'A SIM card mascot and familiar travel objects give YouGo its look.', image: yougoImage, tag: 'Case study', to: '/work/yougosim' },
];

export default function FourthSection() {
  const [openQuestion, setOpenQuestion] = useState(null);
  return (
    <>
      <section className="home-clients page-container motion-section">
        <MotionTitle kind="section" className="client-heading" lines={['Working with clients', 'who push boundaries']} />
        <ClientLogos />
        <div className="home-approach reveal" id="our-approach">
          <img className="home-approach-icon" src={oninovaIcon} alt="" width="88" height="80" />
          <span className="approach-label">OUR APPROACH</span>
          <p>We start by asking how you do things today and what gets in the way. That helps us decide what to build and which tasks are worth automating.</p>
        </div>
      </section>
      <section className="home-insights page-container">
        <div className="home-section-heading motion-section">
          <MotionTitle kind="section" lines={['Ideas, products', '& possibilities']} />
        </div>
        <div className="insight-grid">{insights.map(item => <Link key={item.title} to={item.to} className="insight-card reveal"><div className="insight-image"><img src={item.image} alt="" loading="lazy" /></div><span className="insight-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.text}</p><span className="insight-read">Explore <ArrowIcon /></span></Link>)}</div>
        <div className="section-bottom-link reveal"><Link to="/services" className="text-link">More about what we do <ArrowIcon /></Link></div>
      </section>
      <section className="home-faq page-container">
        <MotionTitle kind="section" className="faq-heading" lines={['FAQs']} />
        <div className="faq-list motion-section">{questions.map(([question, answer], index) => (
          <div className={`faq-item ${openQuestion === index ? 'is-open' : ''}`} key={question}>
            <h3><button aria-expanded={openQuestion === index} aria-controls={`faq-answer-${index}`} id={`faq-question-${index}`} onClick={() => setOpenQuestion(openQuestion === index ? null : index)}><PlusIcon className="faq-plus" /><span>{question}</span></button></h3>
            <div className="faq-answer" id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} inert={openQuestion !== index ? true : undefined}><div><p>{answer}{index === 2 && <> <Link to="/schedule">Let’s talk <ArrowIcon /></Link></>}</p></div></div>
          </div>
        ))}</div>
      </section>
    </>
  );
}
