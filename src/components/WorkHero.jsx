import { MotionTitle } from './Icons';

const WorkHero = () => (
  <section className="work-hero page-container" aria-labelledby="work-heading">
    <MotionTitle as="h1" kind="hero" id="work-heading" className="work-display" lines={['Selected work.']} />
    <div className="inner-hero-bottom">
      <p>
        Here are some of the websites, online stores, apps, and custom business tools we’ve built, including CRM systems.
      </p>
    </div>
  </section>
);

export default WorkHero;
