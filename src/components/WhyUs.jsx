import Icon from './Icon';
import aboutImg from '../assets/images/about-girl.webp';
import { whyUs } from '../data/content';
import './WhyUs.css';

// "Purity Water Clinic" -> "Purity" dark, "Water Clinic" blue
const [titleLead, ...titleRest] = whyUs.title.split(' ');

export default function WhyUs() {
  return (
    <section id="about" className="container why">
      <div className="why__panel">
        <div className="why__text" data-reveal="">
          <span className="why__label">
            <Icon name="drop" size={16} strokeWidth={2.2} />
            {whyUs.label}
          </span>
          <h2 className="why__title">
            {titleLead} <span className="title-accent">{titleRest.join(' ')}</span>
          </h2>
          <p className="why__body why__body--lead">{whyUs.text}</p>
          <p className="why__body">{whyUs.moreText}</p>
        </div>
        <div className="why__media" data-reveal="fade" style={{ '--reveal-delay': '120ms' }}>
          <img
            src={aboutImg}
            alt="A girl holding out a glass of clean water"
            width="700"
            height="775"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
