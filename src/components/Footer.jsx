import logo from '../assets/images/logo.webp';
import Icon from './Icon';
import { contact, footerLinks, socialLinks } from '../data/content';
import './Footer.css';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner" data-reveal="fade">
        <div className="footer__top">
          <img src={logo} alt="Purity Water Purifier Clinic" width="166" height="44" loading="lazy" />
          <nav aria-label="Footer">
            <ul className="footer__links">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="footer__social" aria-label="Social media">
            {socialLinks.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="footer__social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${item.label}`}
                >
                  <Icon name={item.name} size={19} strokeWidth={1.8} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer__bottom">
          <span>© {YEAR} Purity Water Purifier Clinic</span>
          <span>{contact.shortAddress}</span>
        </div>
      </div>
    </footer>
  );
}
