import { Link } from 'react-router-dom';
import { services } from '../data/services';
import { ArrowIcon, MotionTitle } from './Icons';

export default function SecondSection() {
  return (
    <section className="home-services page-container" id="capabilities" aria-labelledby="home-services-title">
      <div className="home-section-heading motion-section">
        <MotionTitle kind="section" id="home-services-title" lines={['What we', 'design & build']} />
      </div>
      <ul className="home-service-grid" role="list">
        {services.map(({ title, id, image, wideImage, imageBackground }) => (
          <li key={id}>
            <Link className="home-service-tile" to={`/services#${id}`}>
              <picture className="home-service-media">
                {wideImage && <source media="(min-width: 1024px)" srcSet={wideImage} />}
                <img
                  src={image}
                  alt=""
                  width="960"
                  height="960"
                  loading="lazy"
                  decoding="async"
                  style={{ background: imageBackground }}
                />
              </picture>
              <div className="home-service-caption">
                <h3>{title}</h3>
                <ArrowIcon />
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className="section-bottom-link reveal">
        <Link to="/services" className="text-link">More about our services <ArrowIcon /></Link>
      </div>
    </section>
  );
}
