import { useEffect, useRef, useState } from 'react';
import logo from '../assets/images/logo.webp';
import Icon from './Icon';
import { contact, navLinks } from '../data/content';
import './Header.css';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const drawerCloseRef = useRef(null);

  // Subtle elevated header look after scrolling past the top bar.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll and allow Escape to close while the mobile drawer is open.
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Move keyboard focus into the drawer once it is visible (it fades in), so Tab
    // doesn't wander through the page behind it.
    const focusTimer = setTimeout(() => drawerCloseRef.current?.focus({ preventScroll: true }), 60);

    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Close the mobile drawer when resizing up to desktop width.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 960px)');
    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  const close = () => {
    document.body.style.overflow = '';
    setOpen(false);
  };

  return (
    <>
      <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header__bar">
          <a href="#top" className="header__logo" aria-label="Purity Water Clinic home">
            <img src={logo} alt="Purity Water Purifier Clinic" width="166" height="44" />
          </a>

          <nav className="header__nav" aria-label="Main">
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={contact.phoneHref}
            className="btn btn--primary header__cta"
            aria-label={`Book now — call ${contact.phoneDisplay}`}
          >
            <Icon name="phone" size={16} strokeWidth={2} />
            Book now
          </a>

          <button
            ref={toggleRef}
            type="button"
            className={`header__toggle${open ? ' is-open' : ''}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="header__burger" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <div
        className={`drawer-backdrop${open ? ' is-open' : ''}`}
        aria-hidden="true"
        onClick={close}
      />

      <aside
        id="mobile-menu"
        className={`drawer${open ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="drawer__head">
          <a href="#top" className="drawer__logo" aria-label="Purity Water Clinic home" onClick={close}>
            <img src={logo} alt="Purity Water Purifier Clinic" width="144" height="38" />
          </a>
          <button
            type="button"
            ref={drawerCloseRef}
            className="drawer__close"
            aria-label="Close menu"
            onClick={() => {
              close();
              toggleRef.current?.focus();
            }}
          >
            <Icon name="close" size={20} strokeWidth={2.2} />
          </button>
        </div>

        <span className="drawer__eyebrow">Navigate</span>
        <nav aria-label="Mobile">
          <ul className="drawer__list">
            {navLinks.map((link, index) => (
              <li key={link.href} style={{ '--i': index }}>
                <a href={link.href} className="drawer__link" onClick={close}>
                  <span>{link.label}</span>
                  <Icon name="chevronRight" size={18} strokeWidth={2} className="drawer__chevron" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="drawer__footer">
          <a
            href={contact.phoneHref}
            className="btn btn--primary drawer__btn"
            aria-label={`Book now — call ${contact.phoneDisplay}`}
            onClick={close}
          >
            <Icon name="phone" size={18} strokeWidth={2} />
            Book now
          </a>
          <a
            href={contact.whatsappHref}
            className="btn drawer__btn drawer__btn--whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            <Icon name="whatsapp" size={18} strokeWidth={2} />
            WhatsApp us
          </a>
          <div className="drawer__meta">
            <span>{contact.hours}</span>
            <span>{contact.shortAddress}</span>
          </div>
        </div>
      </aside>
    </>
  );
}
