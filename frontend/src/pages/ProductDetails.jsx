
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight, FiCheck } from "react-icons/fi";

import ProductGallery from "../components/products/ProductGallery";
import ProductSpecifications from "../components/products/ProductSpecifications";
import RelatedProducts from "../components/products/RelatedProducts";

import {
  getProductBySlug,
  getRelatedProducts,
} from "../data/products";

import "../styles/products.css";

function ProductDetails() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <main className="product-not-found">
        <div className="container">
          <span className="section-eyebrow">
            PRODUCT NOT FOUND
          </span>

          <h1>We couldn't find that product.</h1>

          <p>
            The product may have been moved or is not currently
            available in our catalogue.
          </p>

          <Link to="/products" className="btn btn-primary">
            <FiArrowLeft /> Back to Products
          </Link>
        </div>
      </main>
    );
  }

  const relatedProducts = getRelatedProducts(product);

  return (
    <main className="product-detail-page">
      <div className="container">
        <nav className="product-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/products">Products</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <section className="product-detail-layout">
          <ProductGallery
            images={product.gallery}
            productName={product.name}
          />

          <div className="product-detail-content">
            <span className="section-eyebrow">
              {product.category}
            </span>

            <h1>{product.name}</h1>

            <p className="product-detail-description">
              {product.description}
            </p>

            <div className="product-detail-features">
              <h2>Product Features</h2>

              <ul>
                {product.features.map((feature) => (
                  <li key={feature}>
                    <FiCheck />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="product-detail-cta">
              <Link
                to={`/contact?product=${product.slug}`}
                className="btn btn-primary"
              >
                Enquire About This Product <FiArrowUpRight />
              </Link>

              <p>
                Contact us to discuss availability and
                configuration options.
              </p>
            </div>
          </div>
        </section>

        <section className="product-detail-information">
          <div className="product-information-intro">
            <span className="section-eyebrow">
              PRODUCT INFORMATION
            </span>

            <h2>Specifications & Configurations.</h2>

            <p>
              Product specifications and configurations can
              be confirmed with our team based on your
              business requirements.
            </p>
          </div>

          <div className="product-information-columns">
            <div>
              <h3>Specifications</h3>

              <ProductSpecifications
                specifications={product.specifications}
              />
            </div>

            <div className="product-configurations">
              <h3>Available Configurations</h3>

              <ul>
                {product.configurations.map((configuration) => (
                  <li key={configuration}>
                    <FiCheck />
                    <span>{configuration}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={`/contact?product=${product.slug}`}
                className="text-link"
              >
                Discuss Your Requirements <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </section>
      </div>

      <RelatedProducts products={relatedProducts} />
    </main>
  );
}

export default ProductDetails;
