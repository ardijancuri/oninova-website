import { Link } from 'react-router-dom';
import logo from '../assets/images/oninova-white-logo.svg';
import { MotionTitle } from './Icons';
import '../styles/navigation-footer.css';

const socialLinks = [
  ['Instagram', 'https://www.instagram.com/oninovalabs/'],
  ['LinkedIn', 'https://www.linkedin.com/company/oninovalabs'],
  ['Facebook', 'https://www.facebook.com/profile.php?id=61578768352083'],
  ['X', 'https://x.com/OninovaLabs'],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner motion-section">
        <Link to="/schedule"><MotionTitle as="h2" kind="section" className="site-footer-heading" lines={['Let’s talk about', 'your project.']} /></Link>
        <div className="site-footer-details">
          <div className="site-footer-contact">
            <h3 className="site-footer-label">Contact us</h3>
            <a className="site-footer-email" href="mailto:contact@oninova.net">contact@oninova.net</a>
          </div>
          <div className="site-footer-location">
            <h3 className="site-footer-label">Visit us</h3>
            <address>East Gate A2-1<br />Skopje 1000, North Macedonia</address>
          </div>
          <div className="site-footer-follow">
            <h3 className="site-footer-label">Follow us</h3>
            <div className="site-footer-socials">
              {socialLinks.map(([name, href]) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer">{name}</a>
              ))}
            </div>
          </div>
        </div>
        <Link to="/" className="site-footer-wordmark" aria-label="Oninova home">
          <img src={logo} alt="Oninova" width="253" height="40" />
        </Link>
        <p className="site-footer-copyright">© Oninova {new Date().getFullYear()}. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
