
import ProductCard from "./ProductCard";

function RelatedProducts({ products = [] }) {
  if (!products.length) {
    return null;
  }

  return (
    <section className="related-products section">
      <div className="container">
        <div className="related-products-heading">
          <span className="section-eyebrow">
            YOU MAY ALSO BE INTERESTED IN
          </span>

          <h2>Related Products.</h2>
        </div>

        <div className="product-grid related-product-grid">
          {products.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default RelatedProducts;
