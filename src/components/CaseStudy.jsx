import { Link } from 'react-router-dom';
import { ArrowIcon, LinkArrowIcon, MotionTitle } from './Icons';

export function CaseHeading({ name, client = name, intro, industry, services, site }) {
  return (
    <header className="yougo-case-heading page-container">
      <div className="yougo-case-main-heading">
        <MotionTitle as="h1" kind="standard" className="yougo-case-title" lines={[name]} />
        <p className="yougo-case-intro reveal" style={{ '--reveal-delay': '300ms' }}>{intro}</p>
        {site && (
          <a href={site} className="yougo-case-button reveal" style={{ '--reveal-delay': '350ms' }}>
            <span>Visit the website</span><LinkArrowIcon className="arrow-icon" />
          </a>
        )}
      </div>
      <dl className="yougo-case-metadata reveal">
        <div><dt>Industry</dt><dd>{industry}</dd></div>
        <div><dt>Client</dt><dd>{client}</dd></div>
        <div>
          <dt>Services</dt>
          <dd className="yougo-case-service-list">
            {services.map((service) => <span key={service}>{service}</span>)}
          </dd>
        </div>
      </dl>
    </header>
  );
}

export function CaseTextBlock({ title, paragraphs, children, media }) {
  return (
    <section className={media ? 'yougo-case-story yougo-case-story--with-media page-container' : 'yougo-case-story page-container'}>
      <MotionTitle kind="standard" className="yougo-case-story-title" lines={[title]} />
      <div className="yougo-case-story-copy reveal">
        {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {children}
      </div>
      {media}
    </section>
  );
}

export function CaseImage({ src, alt, width, height, className = '', crop }) {
  const { top = 0, right = 0, bottom = 0, left = 0 } = crop ?? {};
  const croppedWidth = width - left - right;
  const croppedHeight = height - top - bottom;
  const cropStyle = crop && {
    aspectRatio: `${croppedWidth} / ${croppedHeight}`,
    '--crop-image-width': `${100 * width / croppedWidth}%`,
    '--crop-image-top': `${-100 * top / croppedHeight}%`,
    '--crop-image-left': `${-100 * left / croppedWidth}%`,
  };

  return (
    <figure className={`yougo-case-image${crop ? ' yougo-case-image--cropped' : ''} reveal ${className}`} data-motion="image" style={cropStyle}>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    </figure>
  );
}

export function CaseNext({ relatedWork }) {
  return (
    <section className="yougo-case-next page-container">
      <MotionTitle kind="standard" lines={['More of our work']} />
      <div className="yougo-case-next-actions reveal">
        {relatedWork && <Link to={relatedWork.to} className="yougo-case-button" viewTransition><ArrowIcon /><span>{relatedWork.label}</span></Link>}
        <Link to="/work" className="yougo-case-button"><ArrowIcon /><span>Explore our work</span></Link>
        <Link to="/schedule" className="yougo-case-button"><ArrowIcon /><span>Let’s talk</span></Link>
      </div>
    </section>
  );
}
