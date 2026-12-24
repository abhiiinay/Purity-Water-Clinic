import Icon from './Icon';
import { products } from '../data/content';
import './Products.css';

export default function Products() {
  return (
    <section id="products" className="container products">
      <h2 className="section-title" data-reveal="">
        Our <span className="title-accent">Products</span>
      </h2>
      <ul className="products__grid">
        {products.map((product, index) => (
          <li key={product.title} data-reveal="" style={{ '--reveal-delay': `${index * 80}ms` }}>
            <a href="#contact" className="product">
              <div className="product__media">
                <img
                  src={product.image}
                  alt={product.alt}
                  width={product.size[0]}
                  height={product.size[1]}
                  loading="lazy"
                  decoding="async"
                  style={product.position ? { objectPosition: product.position } : undefined}
                />
                <span className="product__go" aria-hidden="true">
                  <Icon name="arrowUpRight" size={20} strokeWidth={2.2} />
                </span>
              </div>
              <div className="product__body">
                <h3 className="product__title">{product.title}</h3>
                <p className="product__text">{product.text}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
