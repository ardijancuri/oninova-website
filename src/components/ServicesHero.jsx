import { Link, useLocation } from 'react-router-dom';
import { services } from '../data/services';
import { ArrowIcon, MotionTitle } from './Icons';

const ServicesHero = () => {
  const { search } = useLocation();

  return (
    <section className="services-hero page-container" aria-labelledby="services-heading">
      <div>
        <MotionTitle as="h1" kind="hero" id="services-heading" className="services-display" lines={['Services']} />
        <p className="services-intro hero-description">We design and build websites, apps, and online stores. We also build custom business software and use AI to automate routine work.</p>
      </div>
      <nav className="services-index" aria-label="Jump to a service">
        <ul role="list">
          {services.map(({ id, title }) => (
            <li key={id}>
              <Link to={{ search, hash: `#${id}` }} state={{ smoothAnchor: true }}>{title}<ArrowIcon /></Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
};

export default ServicesHero;
