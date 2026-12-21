import heroImg from '../assets/images/hero-girl.jpg';
import { hero } from '../data/content';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <h1 className="hero__title">{hero.title}</h1>
        <p className="hero__subtitle">{hero.subtitle}</p>
        <div className="hero__actions">
          <a href={hero.primary.href} className="btn btn--light">
            {hero.primary.label}
          </a>
          <a href={hero.secondary.href} className="btn btn--ghost-light">
            {hero.secondary.label}
          </a>
        </div>
      </div>
      <img
        className="hero__photo"
        src={heroImg}
        alt="A young girl drinking a glass of water"
        width="1378"
        height="1142"
        fetchPriority="high"
      />
    </section>
  );
}
