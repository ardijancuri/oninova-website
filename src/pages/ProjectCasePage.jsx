import { Fragment, useEffect, useRef, useState } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { CaseHeading, CaseNext, CaseTextBlock } from '../components/CaseStudy';
import { ArrowIcon, MotionTitle, PlayIcon, ReplayIcon } from '../components/Icons';
import { MotionCursor } from '../components/MotionCursor';
import { projectArtwork } from './projectArtwork';
import { projectCases } from './projectCases';
import '../styles/schedule-case.css';
import '../styles/project-case.css';

const caseMedia = import.meta.glob('../assets/work/cases/*/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
});

const mediaUrl = (slug, file) => caseMedia[`../assets/work/cases/${slug}/${file}`];

function ProjectClip({ clip, children }) {
  const videoRef = useRef(null);
  const requestedPlayback = useRef(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const label = hasPlayed ? 'Replay' : 'Play';

  useEffect(() => {
    const video = videoRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const minimumVisibility = .35;
    let inView = false;

    const syncPlayback = () => {
      if (!inView || (reducedMotion.matches && !requestedPlayback.current)) {
        video.pause();
      } else if (!video.ended && video.paused) {
        video.play().catch(() => {});
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= minimumVisibility;
      syncPlayback();
    }, { threshold: minimumVisibility });
    observer.observe(video);
    reducedMotion.addEventListener('change', syncPlayback);

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener('change', syncPlayback);
      video.pause();
    };
  }, []);

  const replay = () => {
    const video = videoRef.current;
    requestedPlayback.current = true;
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  return (
    <MotionCursor icon={hasPlayed ? 'replay' : 'play'} label={label}>
      <button
        type="button"
        className="project-case-clip-toggle"
        style={{ aspectRatio: `${clip.width} / ${clip.height}` }}
        aria-label={`${label} ${clip.label}`}
        onClick={replay}
      >
        <video
          ref={videoRef}
          src={clip.src}
          width={clip.width}
          height={clip.height}
          aria-hidden="true"
          preload="none"
          muted
          playsInline
          onPlaying={() => setHasPlayed(true)}
        />
        {!hasPlayed && children}
        <span className="motion-cursor-chip project-case-clip-chip" aria-hidden="true">
          {hasPlayed ? <ReplayIcon /> : <PlayIcon />}
          <span>{label}</span>
        </span>
      </button>
    </MotionCursor>
  );
}

function ProjectScreen({ slug, filename, screen, hero = false, layout = 'full' }) {
  const inset = layout === 'catalog' || layout === 'detail';
  const { alt, caption, desktop, mobile, clip } = screen;
  const picture = (
    <picture>
      <source
        media="(max-width: 680px)"
        srcSet={mediaUrl(slug, `${filename}-mobile.webp`)}
        width={mobile[0]}
        height={mobile[1]}
      />
      <img
        src={mediaUrl(slug, `${filename}.webp`)}
        alt={alt}
        width={desktop[0]}
        height={desktop[1]}
        loading={hero ? 'eager' : 'lazy'}
        fetchPriority={hero ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  );

  return (
    <figure className={inset ? 'project-case-screen page-container' : 'project-case-screen'} data-layout={layout}>
      {clip ? <ProjectClip clip={clip}>{picture}</ProjectClip> : picture}
      <figcaption className={layout === 'full' ? 'project-case-caption page-container' : 'project-case-caption'}>{caption}</figcaption>
    </figure>
  );
}

function ArtworkImage({ slug, image }) {
  return (
    <figure className="project-case-artwork-image reveal" data-motion="image">
      <img
        src={mediaUrl(slug, image.file)}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}

function ProjectArtwork({ slug, artwork }) {
  const [lead, ...support] = artwork.images;
  const isTriptych = artwork.layout === 'triptych';
  const tiles = isTriptych ? artwork.images : support;
  const columns = tiles.map(({ width, height }) => `minmax(0, ${width / height}fr)`).join(' ');

  return (
    <section className="project-case-artwork" aria-labelledby="case-artwork-heading" data-layout={artwork.layout}>
      <div className="project-case-artwork-heading page-container">
        <MotionTitle id="case-artwork-heading" kind="standard" className="yougo-case-story-title" lines={[artwork.title]} />
      </div>
      {!isTriptych && <ArtworkImage slug={slug} image={lead} />}
      <div className="project-case-artwork-grid" style={{ '--artwork-columns': columns }}>
        {tiles.map((image) => <ArtworkImage key={image.file} slug={slug} image={image} />)}
      </div>
    </section>
  );
}

function ProjectMobileApp({ slug, mobileApp }) {
  return (
    <div className="project-case-app" id="mobile-app">
      <CaseTextBlock title={mobileApp.title} paragraphs={mobileApp.paragraphs}>
        <a href={mobileApp.url} className="yougo-case-button">
          <ArrowIcon /><span>View on the App Store</span>
        </a>
      </CaseTextBlock>
      <div className="project-case-app-flow page-container">
        {mobileApp.steps.map((step) => {
          const headingId = `app-workflow-${step.id}`;

          return (
            <section key={step.id} className="project-case-app-chapter" aria-labelledby={headingId}>
              <div className="project-case-app-story">
                <MotionTitle as="h3" id={headingId} className="project-case-app-chapter-title" lines={[step.title]} />
                <p>{step.description}</p>
              </div>
              <div
                className="project-case-app-gallery"
                role="group"
                aria-label={`${step.label} screenshots`}
                tabIndex={0}
                style={{ '--app-screen-count': step.screens.length }}
              >
                {step.screens.map((screen) => (
                  <figure key={screen.file} className="project-case-app-media reveal" data-motion="image">
                    <img
                      className="project-case-app-screen"
                      src={mediaUrl(slug, screen.file)}
                      alt={screen.alt}
                      width={screen.width}
                      height={screen.height}
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption className="project-case-caption">{screen.label}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

export default function ProjectCasePage({ slug }) {
  const {
    name, client, industry, site, services, intro, challenge, challengeScreen, homepageMotion, solution, solutionFirst, detailTitle, detail, screens, mobileApp, operations, relatedWork,
    challengeTitle = 'The challenge',
    solutionTitle = 'What we did',
    artwork = projectArtwork[slug],
  } = projectCases[slug];
  const [homepage, listing, product, ...additionalScreens] = screens;

  const challengeSection = (
    <>
      <CaseTextBlock
        title={challengeTitle}
        paragraphs={challenge}
        media={challengeScreen && (
          <ProjectScreen slug={slug} filename={challengeScreen.filename} screen={challengeScreen} layout="dialog" />
        )}
      />
      {homepageMotion && <ProjectScreen slug={slug} filename={homepageMotion.filename} screen={homepageMotion} layout="catalog" />}
      {artwork && <ProjectArtwork slug={slug} artwork={artwork} />}
    </>
  );
  const solutionSection = (
    <>
      <CaseTextBlock title={solutionTitle} paragraphs={solution} />
      <ProjectScreen slug={slug} filename="listing" screen={listing} layout="catalog" />
    </>
  );

  return (
    <div className="page-shell yougo-case project-case" data-project={slug}>
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <CaseHeading name={name} client={client} industry={industry} services={services} intro={intro} site={site} />

        <ProjectScreen slug={slug} filename="homepage" screen={homepage} layout={homepage.layout} hero />

        {solutionFirst ? <>{solutionSection}{challengeSection}</> : <>{challengeSection}{solutionSection}</>}

        <CaseTextBlock title={detailTitle} paragraphs={detail} />

        <ProjectScreen slug={slug} filename="product" screen={product} layout="detail" />
        {additionalScreens.map((screen) => (
          <Fragment key={screen.filename}>
            {screen.title && <CaseTextBlock title={screen.title} paragraphs={screen.paragraphs} />}
            <ProjectScreen slug={slug} filename={screen.filename} screen={screen} layout="detail" />
          </Fragment>
        ))}

        {mobileApp && <ProjectMobileApp slug={slug} mobileApp={mobileApp} />}
        {operations && <CaseTextBlock title={operations.title} paragraphs={operations.paragraphs} />}
        <CaseNext relatedWork={relatedWork} />
      </main>
      <Footer />
    </div>
  );
}
