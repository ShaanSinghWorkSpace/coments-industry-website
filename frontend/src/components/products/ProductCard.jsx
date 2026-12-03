
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link
        to={`/products/${product.slug}`}
        className="product-card-image"
        aria-label={`View ${product.name}`}
      >
        <img src={product.image} alt={product.name} loading="lazy" />

        <span className="product-card-arrow">
          <FiArrowUpRight />
        </span>
      </Link>

      <div className="product-card-content">
        <span className="product-card-category">
          {product.category}
        </span>

        <h2>
          <Link to={`/products/${product.slug}`}>
            {product.name}
          </Link>
        </h2>

        <p>{product.shortDescription}</p>

        <Link
          to={`/products/${product.slug}`}
          className="product-card-link"
        >
          View Details <FiArrowUpRight />
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
