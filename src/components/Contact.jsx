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

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact__inner">
        <div className="contact__card" data-reveal="">
          <h2 className="contact__title">Contact us</h2>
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
      <div className="contact__map">
        <iframe
          title="Map showing Purity Water Clinic in Mukkam, Kozhikode"
          src={contact.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}
