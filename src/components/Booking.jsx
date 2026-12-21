import dropMark from '../assets/images/drop-mark.webp';
import Icon from './Icon';
import { booking, contact } from '../data/content';
import './Booking.css';

export default function Booking() {
  return (
    <section id="booking" className="booking">
      <div className="container booking__inner">
        <div className="booking__main">
          <div className="booking__head" data-reveal="">
            <div className="booking__intro">
              <h2 className="section-title booking__title">{booking.title}</h2>
              <p className="booking__text">{booking.text}</p>
            </div>
            <a href={contact.phoneHref} className="btn btn--light booking__call">
              <Icon name="phone" size={18} strokeWidth={2} />
              Call {contact.phoneDisplay}
            </a>
          </div>

          <ol className="steps">
            {booking.steps.map((step, index) => (
              <li key={step} className="step" data-reveal="" style={{ '--reveal-delay': `${index * 100}ms` }}>
                <div className="step__track">
                  <span className="step__num">{index + 1}</span>
                  <span className="step__line" aria-hidden="true" />
                </div>
                <h3 className="step__title">{step}</h3>
              </li>
            ))}
          </ol>
        </div>

        <img
          className="booking__mark"
          src={dropMark}
          alt=""
          width="582"
          height="840"
          loading="lazy"
          decoding="async"
          data-reveal="fade"
        />
      </div>
    </section>
  );
}
