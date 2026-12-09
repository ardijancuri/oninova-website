import { Link } from 'react-router-dom';
import argjira from '../assets/work/covers/argjira.webp';
import bestMobile from '../assets/work/covers/best-mobile-storefront.webp';
import nukaHome from '../assets/work/covers/nuka-home.webp';
import { recentProjects } from '../data/recentProjects';
import { yougoBrandingProject } from '../data/yougoProjects';
import argjiraCase from '../pages/cases/argjira';
import nukaHomeCase from '../pages/cases/nuka-home';
import { ArrowIcon, MotionTitle } from './Icons';
import { MotionCursor } from './MotionCursor';

const projects = [
  ...[...recentProjects, yougoBrandingProject].map(({ title, description, summary, services, image, link }) => ({
    title,
    description: summary ?? description,
    tags: services,
    image,
    to: link,
  })),
  {
    title: argjiraCase.name,
    description: 'Point-of-sale software for selling gold by weight, managing inventory, and tracking invoices.',
    tags: argjiraCase.services,
    image: argjira,
    to: '/work/argjira',
  },
  {
    title: nukaHomeCase.name,
    description: 'An online bedding store where shoppers can place orders and businesses can apply for wholesale access.',
    tags: nukaHomeCase.services,
    image: nukaHome,
    to: '/work/nuka-home',
  },
  {
    title: 'Best Mobile',
    description: 'An online phone store and custom retail software for CRM, inventory, and POS.',
    tags: ['E-commerce', 'UI/UX', 'Development', 'Retail Software', 'POS'],
    image: bestMobile,
    to: '/work/best-mobile',
  },
];

function ProjectCard({ project }) {
  const image = <div className="home-project-image"><img src={project.image} alt={`${project.title} project by Oninova`} loading="lazy" decoding="async" /></div>;
  const content = (
    <>
      {project.to ? <MotionCursor label="View work" className="home-project-cursor">{image}</MotionCursor> : image}
      <div className="home-project-info">
        <MotionTitle as="h3" lines={[project.title]} />
        <p className="reveal" data-motion="description">{project.description}</p>
        <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      </div>
    </>
  );
  return (
    <article className="home-project reveal">
      {project.to ? <Link to={project.to} className="block" viewTransition>{content}</Link> : content}
    </article>
  );
}

export default function ThirdSection() {
  return (
    <section className="home-work page-container" id="selected-work">
      <div className="home-work-layout">
        <MotionTitle kind="section" className="work-section-heading" lines={['Selected', 'Works']} />
        <div className="home-project-grid">
          {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
      </div>
      <div className="section-bottom-link reveal"><Link to="/work" className="text-link">More of our work <ArrowIcon /></Link></div>
    </section>
  );
}
