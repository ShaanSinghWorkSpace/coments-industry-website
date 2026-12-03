
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import SectionHeader from "../common/SectionHeader";
import { productCategories } from "../../data/homeData";

function ProductCategories() {
  return (
    <section className="products-section section">
      <div className="container">
        <div className="products-heading-row">
          <SectionHeader
            eyebrow="WHAT WE OFFER"
            title="Equipment for Every Commercial Need."
            description="Explore equipment categories designed for professional food businesses and commercial environments."
          />

          <Link to="/products" className="text-link products-view-all">
            View All Products <FiArrowUpRight />
          </Link>
        </div>

        <div className="category-grid">
          {productCategories.map((category) => (
            <Link
              to={category.link}
              className="category-card"
              key={category.number}
            >
              <div className="category-image">
                <img src={category.image} alt={category.title} />

                <span className="category-number">
                  {category.number}
                </span>

                <span className="category-arrow">
                  <FiArrowUpRight />
                </span>
              </div>

              <div className="category-content">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductCategories;
