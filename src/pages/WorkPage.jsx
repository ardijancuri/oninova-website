import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import WorkHero from '../components/WorkHero';
import Footer from '../components/Footer';
import { ArrowIcon, MotionTitle } from '../components/Icons';
import { MotionCursor } from '../components/MotionCursor';
import { recentProjects } from '../data/recentProjects';
import { yougoBrandingProject } from '../data/yougoProjects';
import { projectCases } from './projectCases';
import argjira from '../assets/work/covers/argjira.webp';
import dizelServisSlave from '../assets/work/covers/dizel-servis-slave.webp';
import homeplus from '../assets/work/covers/homeplus.webp';
import nukaHome from '../assets/work/covers/nuka-home.webp';
import sallta from '../assets/work/covers/sallta.webp';
import takatTv from '../assets/work/covers/takat-tv.webp';
import tonusImage from '../assets/work/covers/tonus-hd.webp';
import trofta from '../assets/work/covers/trofta-hd.webp';
import tiamo from '../assets/work/covers/tiamo-hd.webp';
import monfrere from '../assets/work/covers/monfrere.webp';
import pevalit from '../assets/work/covers/pevalit.webp';
import flutra from '../assets/work/covers/flutra-shoes.webp';
import bestMobile from '../assets/work/covers/best-mobile-storefront.webp';
import marah from '../assets/work/covers/marah-homepage-hd.webp';
import premiumPark from '../assets/images/premium-park.avif';
import burdemPlastik from '../assets/work/covers/burdem-plastik-hd.webp';
import ocean from '../assets/images/ocean.avif';
import cioccolatitaliani from '../assets/work/covers/cioccolatitaliani-hd.webp';
import tesorouno from '../assets/work/covers/tesorouno-hd.webp';
import lesnamax from '../assets/work/covers/lesnamax-hd.webp';
import saraTransporte from '../assets/work/covers/sara-transporte.webp';
import '../styles/inner-pages.css';

const projects = [
  ...recentProjects,
  {
    id: 'homeplus',
    title: projectCases.homeplus.name,
    description: 'An upcoming online store for home goods, garden supplies, and DIY tools.',
    image: homeplus,
    width: 1254,
    height: 1254,
    link: '/work/homeplus',
    services: projectCases.homeplus.services,
  },
  {
    title: 'Argjira', description: 'A point-of-sale system for selling gold by weight, managing stock, and tracking invoices.', image: argjira, width: 1254, height: 1254, link: '/work/argjira',
    services: projectCases.argjira.services,
  },
  {
    title: projectCases['nuka-home'].name, description: 'A home textiles store where shoppers can order bedding and businesses can apply for wholesale access.', image: nukaHome, width: 1254, height: 1254, link: '/work/nuka-home',
    services: projectCases['nuka-home'].services,
  },
  yougoBrandingProject,
  {
    title: 'Pevalit', description: 'A multilingual catalog where buyers can compare construction materials, check specifications, and request a quote.', image: pevalit, width: 1254, height: 1254, link: '/work/pevalit',
    services: projectCases.pevalit.services,
  },
  {
    title: 'Best Mobile', description: 'Online store and retail software for CRM, inventory, and POS', image: bestMobile, width: 1254, height: 1254, link: '/work/best-mobile',
    services: projectCases['best-mobile'].services,
  },
  {
    title: 'Marah', description: 'A womenswear store that connects runway and campaign photography with shoppable collections.', image: marah, width: 1200, height: 1200, link: '/work/marah',
    services: projectCases.marah.services,
  },
  {
    title: 'LesnaMax', description: 'A redesigned furniture and home goods catalog for browsing by room or product type.', image: lesnamax, width: 1066, height: 1475, link: '/work/lesnamax',
    services: projectCases.lesnamax.services,
  },
  {
    id: 'sara-transporte-ag',
    title: 'Sara Transporte AG',
    description: 'Multilingual logistics website',
    services: ['Web design', 'Development'],
    image: saraTransporte,
    width: 1250,
    height: 1250,
    link: '/work/sara-transporte-ag',
  },
  {
    title: 'Tonus', description: 'An interactive 3D website showcasing Tonus bread and its packaging.', image: tonusImage, width: 1293, height: 1217,
    services: ['3D website'],
  },
  {
    title: 'Flutra Shoes', description: 'An online footwear store designed to help shoppers browse by style, brand, and size.', image: flutra, width: 1254, height: 1254, link: '/work/flutra-shoes',
    services: projectCases['flutra-shoes'].services,
  },
  {
    title: 'Trofta', description: 'A hotel website and booking system for exploring rooms, suites, dining, and spa facilities.', image: trofta, width: 1157, height: 1360,
    services: ['Website', 'Booking system'],
  },
  {
    title: 'Salltanet', description: 'A website that introduces the brand agency’s approach, showreel, and creative services.', image: sallta, width: 1254, height: 1254, link: '/work/sallta',
    services: projectCases.sallta.services,
  },
  {
    title: 'Takat Studios', description: 'A film portfolio where producers can watch commercial work, browse the equipment guide, and contact the studio.', image: takatTv, width: 1254, height: 1254, link: '/work/takat-tv',
    services: projectCases['takat-tv'].services,
  },
  {
    title: 'Tiamo', description: 'A product website for browsing Tiamo’s selection of beef and chicken products.', image: tiamo, width: 1099, height: 1431,
    services: ['Website'],
  },
  {
    title: 'Burdem Plastik', description: 'An online catalog for browsing plastic packaging and container options.', image: burdemPlastik, width: 1075, height: 1463,
    services: ['Website', 'Product catalog'],
  },
  {
    title: 'Monfrere', description: 'A restaurant website with a photo-led menu that highlights featured dishes.', image: monfrere, width: 1462, height: 1076,
    services: ['Website'],
  },
  {
    title: 'Premium Park Hotel', description: 'A hotel website for exploring rooms, planning a conference, and booking a stay in Prizren.', image: premiumPark, width: 441, height: 785, link: '/work/premium-park-hotel',
    services: projectCases['premium-park-hotel'].services,
  },
  {
    title: 'Dizel Servis Slave', description: 'A bilingual website that helps drivers find diesel repair services and call the workshop.', image: dizelServisSlave, width: 1254, height: 1254, link: '/work/dizel-servis-slave',
    services: projectCases['dizel-servis-slave'].services,
  },
  {
    title: 'Ocean', description: 'A website redesign built around bold color and playful 3D imagery.', image: ocean, width: 441, height: 489,
    services: ['Website redesign'],
  },
  {
    title: 'Cioccolatitaliani', description: 'A mobile-friendly digital menu with photography to help diners explore the dishes.', image: cioccolatitaliani, width: 1131, height: 1391,
    services: ['Digital menu'],
  },
  {
    title: 'Tesorouno', description: 'A product showcase that presents the range through its colors, finishes, and details.', image: tesorouno, width: 1151, height: 1366,
    services: ['Website'],
  },
];

const coverRatios = {
  oriente: '4 / 5',
  argjira: '5 / 4',
  pevalit: '5 / 4',
  'best-mobile': '4 / 5',
};

const Project = ({ project, index }) => {
  const id = project.id ?? project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const aspectRatio = coverRatios[id] ?? `${project.width} / ${project.height}`;
  const image = (
    <div className="work-project-image" style={{ aspectRatio }}>
      <img src={project.image} width={project.width} height={project.height} alt={`${project.title} — ${project.description}`} loading={index < 2 ? 'eager' : 'lazy'} decoding="async" />
    </div>
  );
  const content = (
    <>
      {project.link ? <MotionCursor label="View work">{image}</MotionCursor> : image}
      <div className="work-project-caption">
        <MotionTitle as="h2" kind="standard" lines={[project.title]} />
        <div className="project-tags" role="list" aria-label="Project services">
          {project.services.map((service) => <span key={service} role="listitem">{service}</span>)}
        </div>
      </div>
    </>
  );
  return (
    <article id={id} className="work-project reveal">
      {project.link ? (
        <Link className="work-project-link" to={project.link} viewTransition aria-label={`Explore ${project.title}`}>{content}</Link>
      ) : content}
    </article>
  );
};

const WorkPage = () => {
  const gridRef = useRef(null);

  useLayoutEffect(() => {
    const grid = gridRef.current;
    const cards = Array.from(grid.children);
    grid.dataset.masonry = 'true';

    const layout = () => {
      const styles = getComputedStyle(grid);
      const rowHeight = parseFloat(styles.gridAutoRows);
      if (!rowHeight) return;

      // Each card spans enough tracks for its content and the gap underneath it.
      const rowGap = parseFloat(styles.getPropertyValue('--work-row-gap'));
      const spans = cards.map(card => Math.ceil((card.getBoundingClientRect().height + rowGap) / rowHeight));
      cards.forEach((card, index) => card.style.setProperty('--work-row-span', spans[index]));
    };

    layout();
    const resize = new ResizeObserver(layout);
    cards.forEach(card => resize.observe(card));
    return () => resize.disconnect();
  }, []);

  return (
    <div className="page-shell work-page">
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <WorkHero />
        <section id="projects" className="work-projects page-container" aria-label="Oninova projects">
          <div ref={gridRef} className="work-project-grid">
            {projects.map((project, index) => <Project key={project.title} project={project} index={index} />)}
          </div>
          <div className="work-endnote reveal"><p>Have a project in mind?</p><a className="text-link" href="mailto:contact@oninova.net">Email us <ArrowIcon /></a></div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default WorkPage;
