import Icon from './Icon';
import { services } from '../data/content';
import './Services.css';

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container services__inner">
        <h2 className="section-title" data-reveal="">
          Our <span className="title-accent">Services</span>
        </h2>
        <ul className="services__grid">
          {services.map((service, index) => (
            <li
              key={service.title}
              className={`service${service.featured ? ' service--featured' : ''}`}
              data-reveal=""
              style={{ '--reveal-delay': `${index * 80}ms` }}
            >
              <div className="service__top">
                <Icon name={service.icon} size={36} strokeWidth={1.6} className="service__icon" />
                {service.badge && <span className="service__badge">{service.badge}</span>}
              </div>
              <h3 className="service__title">{service.title}</h3>
              <p className="service__text">{service.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
