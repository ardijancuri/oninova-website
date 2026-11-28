import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { CaseHeading, CaseImage, CaseNext, CaseTextBlock } from '../components/CaseStudy';
import { MotionTitle } from '../components/Icons';
import heroSection from '../assets/work/yougosim/hero-section.jpg';
import firstSection from '../assets/work/yougosim/1-section.jpg';
import secondSection from '../assets/work/yougosim/2-section.jpg';
import solutionOne from '../assets/work/yougosim/solution-1.jpg';
import solutionTwo from '../assets/work/yougosim/solution-2.jpg';
import solutionThree from '../assets/work/yougosim/solution-3.jpg';
import socialOne from '../assets/work/yougosim/social-1.png';
import socialTwo from '../assets/work/yougosim/social-2.png';
import socialThree from '../assets/work/yougosim/social-3.png';
import youGoOnline from '../assets/work/yougosim/yougo-online.jpg';
import youGoLogoOnline from '../assets/work/yougosim/yougo-logo-online.svg';
import mattePlastic from '../assets/work/yougosim/matte-plastic.jpg';
import metalFrame from '../assets/work/yougosim/metal-frame.jpg';
import latex from '../assets/work/yougosim/latex.jpg';
import plastic from '../assets/work/yougosim/plastic.jpg';
import polycarbonate from '../assets/work/yougosim/polycarbonate.jpg';
import softTouch from '../assets/work/yougosim/soft-touch.jpg';
import textileCotton from '../assets/work/yougosim/textile-cotton.jpg';
import nylonCard from '../assets/work/yougosim/nylon-card.jpg';
import '../styles/schedule-case.css';

const solutionGallery = [
  { src: solutionOne, alt: 'YouGo luggage tag on a purple suitcase', width: 640, height: 1013 },
  { src: solutionTwo, alt: 'Stacked YouGo bucket hats in brand colors', width: 640, height: 1013, crop: { bottom: 2 } },
  { src: solutionThree, alt: 'YouGo eSIM cards on a bright green textile surface', width: 639, height: 1012 },
];

const socialGallery = [
  { src: socialOne, alt: 'YouGo campaign mockup in Pisa', width: 640, height: 809 },
  { src: socialTwo, alt: 'YouGo campaign mockup in snowy mountains', width: 640, height: 809 },
  { src: socialThree, alt: 'YouGo campaign mockup in Paris', width: 640, height: 809 },
];

const materialGallery = [
  {
    src: softTouch,
    alt: 'YouGo eSIM card material tile',
    title: 'Soft-touch Plastic',
  },
  {
    src: polycarbonate,
    alt: 'YouGo luggage material tile',
    title: 'Glossy Polycarbonate',
  },
  {
    src: latex,
    alt: 'YouGo heart pillow material tile',
    title: 'Glossy Latex',
  },
  {
    src: plastic,
    alt: 'YouGo wifi icon material tile',
    title: 'Glossy Plastic',
  },
  {
    src: metalFrame,
    alt: 'YouGo deck chair material tile',
    title: 'Powder Metal Frame + Textile',
  },
  {
    src: mattePlastic,
    alt: 'YouGo boarding tag material tile',
    title: 'Matte Plastic',
  },
  {
    src: textileCotton,
    alt: 'YouGo bucket hat material tile',
    title: 'Textile (Cotton Twill Fabric)',
  },
  {
    src: nylonCard,
    alt: 'YouGo parachute material tile',
    title: 'Nylon Cord',
  },
];

const YouGoSimPage = () => {
  return (
    <div className="page-shell yougo-case">
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <CaseHeading
          name="YouGo eSIM"
          intro="YouGo is a store where travelers can buy mobile data for trips abroad. We worked out how to explain travel eSIMs to first-time buyers and designed the brand, including its logo, SIM card mascot, and campaign images."
          industry="Travel & connectivity"
          services={['Branding', 'Product strategy']}
        />

        <figure className="yougo-case-hero-media reveal" data-motion="image">
          <img
            src={heroSection}
            alt="YouGo eSIM hero composition"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            width="1919"
            height="860"
          />
        </figure>

        <CaseTextBlock
          title="Creative Challenges"
          paragraphs={[
            'YouGo needed to stand out in a crowded telecom market and earn the trust of people trying an eSIM for the first time. Its identity also had to appeal to frequent travelers and remote workers who want an easy way to get online abroad.',
          ]}
        />

        <div className="yougo-case-opening-gallery page-container">
          <CaseImage src={firstSection} alt="YouGo card with travel ring and boarding pass" width={1390} height={926} />
          <CaseImage
            src={secondSection}
            alt="YouGo travel object brand system"
            width={1390}
            height={849}
            crop={{ top: 3, right: 3, bottom: 3, left: 3 }}
          />
        </div>

        <CaseTextBlock
          title="Brand identity"
          paragraphs={[
            'We designed the YouGo logo and mascot to read clearly at the scale of a marketplace icon or a campaign image. Bold colors and simple type bring them together with the travel props.',
            'We used the line “Anywhere YouGo, YouGo Online” across the brand and its campaigns.',
          ]}
        />

        <div className="yougo-case-solution-gallery">
          {solutionGallery.map((image) => <CaseImage key={image.alt} {...image} />)}
        </div>

        <CaseTextBlock
          title="Product strategy"
          paragraphs={[
            'We made getting online abroad the main promise. The SIM card gave first-time eSIM buyers a familiar cue for what the product does. Boarding passes and luggage showed where it fit into a trip.',
          ]}
        />

        <section className="yougo-case-campaign" aria-label="YouGo campaign imagery">
          <div className="page-container">
            <div className="yougo-case-social-gallery">
              {socialGallery.map((image) => <CaseImage key={image.alt} {...image} />)}
            </div>
            <div className="yougo-case-online">
              <div className="yougo-case-online-title reveal">
                <img src={youGoLogoOnline} alt="YouGo logo" loading="lazy" />
                <p>Anywhere YouGo,<br />YouGo Online</p>
              </div>
              <CaseImage src={youGoOnline} alt="YouGo cards floating outside an airplane window" width={1248} height={619} />
            </div>
          </div>
        </section>

        <section className="yougo-case-materials page-container" aria-labelledby="yougo-materials-heading">
          <div className="yougo-case-materials-heading">
            <MotionTitle kind="standard" id="yougo-materials-heading" lines={['Character in every detail.']} />
          </div>
          <div className="yougo-case-material-grid">
            {materialGallery.map((image) => (
              <figure key={image.alt} className="yougo-case-material reveal" data-motion="image">
                <div><img src={image.src} alt={image.alt} width="434" height="272" loading="lazy" decoding="async" /></div>
                <figcaption>{image.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <CaseTextBlock
          title="Testing the campaign"
          paragraphs={[
            'We tested campaign concepts on TikTok, Instagram, Google, and YouTube as we developed the identity. The results helped us refine the imagery for each channel.',
            'We created still and animated assets for fast-moving feeds, using the same mascot, colors, and travel imagery to make each piece recognizable as YouGo.',
          ]}
        />

        <CaseNext relatedWork={{ to: '/work/yougosim-platform', label: 'Explore the web platform' }} />
      </main>
      <Footer />
    </div>
  );
};

export default YouGoSimPage;
