import Icon from './Icon';
import { contact, waterTesting } from '../data/content';
import './WaterTesting.css';

export default function WaterTesting() {
  return (
    <section id="water-testing" className="testing" aria-labelledby="testing-title">
      <div className="container">
        <div className="testing__panel">
          <div className="testing__content" data-reveal="">
            <p className="testing__area">
              <Icon name="pin" size={17} strokeWidth={2.2} />
              {waterTesting.area}
            </p>
            <h2 id="testing-title" className="testing__title">
              {waterTesting.titleLead} <span className="testing__accent">{waterTesting.titleAccent}</span>
            </h2>
            <p className="testing__text">{waterTesting.text}</p>
            <div className="testing__actions">
              <a href={contact.phoneHref} className="btn btn--light">
                <Icon name="phone" size={18} strokeWidth={2} />
                Call {contact.phoneDisplay}
              </a>
              <a
                href={contact.whatsappHref}
                className="btn btn--ghost-light"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" size={19} strokeWidth={1.9} />
                WhatsApp
              </a>
            </div>
          </div>

          {/* One test tube for each test; they fill when the section scrolls into view */}
          <ul className="tubes" data-reveal="fade">
            {waterTesting.tests.map((test, index) => (
              <li key={test.name} className="tube" style={{ '--i': index }}>
                <span className="tube__glass" aria-hidden="true">
                  <span className="tube__liquid" />
                </span>
                <span className="tube__name">{test.name}</span>
                <span className="tube__unit">{test.unit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
