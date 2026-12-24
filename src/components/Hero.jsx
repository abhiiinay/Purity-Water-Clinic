import heroImg from '../assets/images/hero-girl.webp';
import heroImgSmall from '../assets/images/hero-girl-800.webp';
import { hero } from '../data/content';
import './Hero.css';

// "Healthy Water, Healthy Family." -> first part white, second part light blue
const [titleLead, titleAccent] = hero.title.split(/,\s*/);

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <h1 className="hero__title">
          {titleAccent ? (
            <>
              {titleLead},<span className="hero__title-accent"> {titleAccent}</span>
            </>
          ) : (
            hero.title
          )}
        </h1>
        <p className="hero__subtitle">{hero.subtitle}</p>
        <div className="hero__actions">
          <a href={hero.primary.href} className="btn btn--light hero__primary">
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
        srcSet={`${heroImgSmall} 800w, ${heroImg} 1378w`}
        sizes="(max-width: 1179px) min(100vw, 680px), 1000px"
        alt="A young girl drinking a glass of water"
        width="1378"
        height="1142"
        fetchPriority="high"
      />
    </section>
  );
}
