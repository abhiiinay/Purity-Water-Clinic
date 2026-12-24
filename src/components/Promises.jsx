import Icon from './Icon';
import { promises } from '../data/content';
import './Promises.css';

export default function Promises() {
  return (
    <section id="promises" className="promises" aria-label="Our promises">
      <div className="container promises__grid">
      {promises.map((item, index) => (
        <article
          key={item.title}
          className="promise"
          data-reveal=""
          style={{ '--reveal-delay': `${index * 90}ms` }}
        >
          <div className="promise__top">
            <span className="icon-circle promise__icon">
              <Icon name={item.icon} size={28} strokeWidth={1.7} />
            </span>
            <span className="promise__num" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
          <h3 className="promise__title">{item.title}</h3>
          <p className="promise__text">{item.text}</p>
        </article>
      ))}
      </div>
    </section>
  );
}
