import aboutImg from '../assets/images/about-girl.webp';
import { whyUs } from '../data/content';
import './WhyUs.css';

export default function WhyUs() {
  return (
    <section id="about" className="container why">
      <div className="why__text" data-reveal="">
        <span className="why__label">{whyUs.label}</span>
        <h2 className="why__title">{whyUs.title}</h2>
        <p className="why__body">{whyUs.text}</p>
        <p className="why__body">{whyUs.moreText}</p>
      </div>
      <div className="why__media" data-reveal="" style={{ '--reveal-delay': '120ms' }}>
        <img
          src={aboutImg}
          alt="A girl holding out a glass of clean water"
          width="700"
          height="775"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
