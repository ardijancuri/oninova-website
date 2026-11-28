import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/images/oninova-white-logo.svg';
import { LinkArrowIcon } from './Icons';
import '../styles/navigation-footer.css';

const menuItems = [
  { title: 'Work', path: '/work' },
  { title: 'Services', path: '/services' },
  { title: 'Home', path: '/' },
  { title: 'Let’s talk', path: '/schedule' },
];

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuWidth, setMenuWidth] = useState(null);
  const headerRef = useRef(null);
  const actionsRef = useRef(null);
  const menuRef = useRef(null);
  const firstLinkRef = useRef(null);
  const triggerRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    const menu = menuRef.current;
    const measureMenu = () => setMenuWidth(menu.getBoundingClientRect().width);
    const observer = new ResizeObserver(measureMenu);
    observer.observe(menu);
    measureMenu();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      setMenuOpen(false);
      triggerRef.current?.focus({ preventScroll: true });
    };
    const handlePointerDown = (event) => {
      if (!actionsRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const handleFocus = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('focusin', handleFocus);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('focusin', handleFocus);
    };
  }, [menuOpen]);

  const toggleMenu = (event) => {
    const opening = !menuOpen;
    setMenuOpen(opening);
    if (opening && event.detail === 0) requestAnimationFrame(() => firstLinkRef.current?.focus({ preventScroll: true }));
  };

  return (
    <header ref={headerRef} className={`site-header${menuOpen ? ' has-open-menu' : ''}`}>
      <nav className="site-header-inner" aria-label="Main navigation">
        <Link to="/schedule" className="site-talk-link" onClick={() => setMenuOpen(false)}>
          <LinkArrowIcon className="site-talk-arrow" />
          <span>Let’s talk</span>
        </Link>
        <Link to="/" className="site-wordmark" onClick={() => setMenuOpen(false)} aria-label="Oninova home">
          <img src={logo} alt="Oninova" width="253" height="40" />
        </Link>
        <div ref={actionsRef} className={`site-header-actions${menuOpen ? ' is-open' : ''}`} style={menuWidth === null ? undefined : { '--menu-width': `${menuWidth}px` }}>
          <span className="site-menu-backdrop" aria-hidden="true" />
          <span className="site-trigger-backdrop" aria-hidden="true" />
          <button
            ref={triggerRef}
            className={`site-menu-trigger${menuOpen ? ' is-open' : ''}`}
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="site-navigation-menu"
            onClick={toggleMenu}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown' && menuOpen) {
                event.preventDefault();
                firstLinkRef.current?.focus({ preventScroll: true });
              }
            }}
          >
            <span className="site-plus" aria-hidden="true" />
          </button>
          <div
            ref={menuRef}
            id="site-navigation-menu"
            className={`site-menu${menuOpen ? ' is-open' : ''}`}
            data-lenis-prevent
            aria-hidden={!menuOpen}
            inert={!menuOpen}
          >
            {menuItems.map(({ title, path }, index) => (
              <span className="site-menu-item" key={path} style={{ '--menu-delay': `${.05 * (menuItems.length - index)}s` }}>
                <Link
                  ref={index === 0 ? firstLinkRef : undefined}
                  to={path}
                  className="site-menu-link"
                  onClick={() => setMenuOpen(false)}
                  aria-current={pathname === path || (path === '/work' && pathname.startsWith('/work/')) ? 'page' : undefined}
                >{title}</Link>
              </span>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
