import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { contact } from '../data/content';
import './Contact.css';

const rows = [
  { icon: 'clock', title: 'Working hours', value: contact.hours },
  { icon: 'phone', title: 'Call anytime', value: contact.phoneDisplay, href: contact.phoneHref },
  {
    icon: 'whatsapp',
    title: 'WhatsApp',
    value: contact.whatsappDisplay,
    href: contact.whatsappHref,
    whatsapp: true,
  },
  { icon: 'pin', title: 'Visiting address', value: contact.address },
];

// The map code (Leaflet) is only downloaded when the visitor scrolls near the contact section.
const MapView = lazy(() => import('./MapView'));

export default function Contact() {
  const mapRef = useRef(null);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    const el = mapRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setShowMap(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '800px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="contact">
      <div className="container contact__inner">
        <div className="contact__card" data-reveal="">
          <h2 className="contact__title">
            Contact <span className="title-accent">us</span>
          </h2>
          <ul className="contact__list">
            {rows.map((row) => (
              <li key={row.title} className="contact__row">
                <span className={`icon-circle contact__icon${row.whatsapp ? ' contact__icon--whatsapp' : ''}`}>
                  <Icon name={row.icon} size={20} strokeWidth={1.9} />
                </span>
                <div className="contact__detail">
                  <h3 className="contact__label">{row.title}</h3>
                  {row.href ? (
                    <a
                      href={row.href}
                      className={`contact__value contact__link${row.whatsapp ? ' contact__link--whatsapp' : ''}`}
                      {...(row.whatsapp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {row.value}
                    </a>
                  ) : (
                    <span className="contact__value">{row.value}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="contact__map" ref={mapRef}>
        {showMap ? (
          <Suspense fallback={<div className="contact__map-canvas" />}>
            <MapView className="contact__map-canvas" />
          </Suspense>
        ) : (
          <div className="contact__map-canvas" />
        )}
        <a href={contact.mapLink} className="contact__map-open" target="_blank" rel="noopener noreferrer">
          <Icon name="pin" size={16} strokeWidth={2} />
          Open in Google Maps
        </a>
      </div>
    </section>
  );
}
