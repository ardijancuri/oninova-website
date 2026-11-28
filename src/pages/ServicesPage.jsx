import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import ServicesHero from '../components/ServicesHero';
import Footer from '../components/Footer';
import { ArrowIcon, MotionTitle } from '../components/Icons';
import { services } from '../data/services';
import '../styles/inner-pages.css';

const process = [
  { title: 'Understand.', description: 'We talk about who will use it, what they need to do, and what to build first.' },
  { title: 'Create.', description: 'We design the screens and make a prototype you can try.' },
  { title: 'Build & improve.', description: 'We build and test the product, connect it to the tools you use, and help with updates after launch.' },
];

const ServicesPage = () => (
  <div className="page-shell services-page">
    <Navigation />
    <main id="main-content" tabIndex={-1}>
      <ServicesHero />
      <section id="capabilities" className="services-capabilities page-container" aria-label="Service details">
        <div className="services-grid">
          {services.map((service) => (
            <article id={service.id} className="service-row" key={service.id} aria-labelledby={`${service.id}-heading`} tabIndex={-1}>
              <figure className="service-row-media reveal" data-motion="image" style={{ background: service.imageBackground }}>
                <img
                  src={service.detailImage ?? service.wideImage ?? service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <MotionTitle as="h2" kind="standard" id={`${service.id}-heading`} lines={[service.title]} />
              <div className="service-row-detail">
                <p className="reveal" data-motion="description">{service.description}</p>
                <ul className="service-capability-list">
                  {service.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="services-capabilities-end"><Link className="text-link" to="/work" viewTransition>View our work <ArrowIcon /></Link></div>
      </section>
      <section className="services-process" aria-labelledby="process-heading">
        <div className="page-container">
          <div className="process-heading">
            <MotionTitle as="h2" kind="standard" id="process-heading" lines={['The whole journey.', 'Or the next step.']} />
            <p className="reveal" data-motion="description">We can start with an idea or pick up an existing site, app, or tool.</p>
          </div>
          <div className="process-steps">
            {process.map((step, index) => (
              <article className="reveal" key={step.title} style={{ '--reveal-delay': `${index * 200 + 500}ms` }}>
                <span className="process-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
          <a className="text-link process-contact reveal" href="mailto:contact@oninova.net">Let's talk about your project <ArrowIcon /></a>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default ServicesPage;
