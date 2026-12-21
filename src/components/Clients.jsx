import { clients } from '../data/content';
import './Clients.css';

export default function Clients() {
  return (
    <section id="clients" className="clients">
      <div className="container clients__inner">
        <h2 className="clients__title" data-reveal="">Our clients</h2>
        <ul className="clients__logos">
          {clients.map((client, index) => (
            <li key={client.name} data-reveal="fade" style={{ '--reveal-delay': `${index * 70}ms` }}>
              <img
                src={client.logo}
                alt={client.name}
                loading="lazy"
                decoding="async"
                style={{ '--logo-h': `${client.maxHeight}px` }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
