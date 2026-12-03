
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

import CategoryFilter from "../components/products/CategoryFilter";
import ProductGrid from "../components/products/ProductGrid";
import SectionHeader from "../components/common/SectionHeader";

import { products } from "../data/products";
import "../styles/products.css";

function Products() {
  const [activeCategory, setActiveCategory] = useState("All Products");

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All Products") {
      return products;
    }

    return products.filter(
      (product) => product.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <main className="products-page">
      <section className="products-page-hero">
        <div className="container">
          <div className="products-page-hero-content">
            <span className="section-eyebrow">
              COMENTS INDUSTRY · PRODUCT CATALOGUE
            </span>

            <h1>
              Equipment for
              <span> Every Commercial Need.</span>
            </h1>

            <p>
              Explore commercial kitchen, display, refrigeration
              and cooling equipment for professional food businesses.
            </p>

            <div className="products-page-hero-bottom">
              <span>ESTABLISHED 1992</span>
              <span>PRODUCTS & SOLUTIONS</span>
            </div>
          </div>
        </div>
      </section>

      <section className="products-catalogue section">
        <div className="container">
          <div className="catalogue-heading">
            <SectionHeader
              eyebrow="EXPLORE OUR RANGE"
              title="Find the Right Equipment."
              description="Browse our product categories and explore equipment for your business requirements."
            />
          </div>

          <CategoryFilter
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          <div className="catalogue-results">
            <span>
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "Product" : "Products"}
            </span>

            <span>
              {activeCategory === "All Products"
                ? "All Categories"
                : activeCategory}
            </span>
          </div>

          <ProductGrid products={filteredProducts} />
        </div>
      </section>

      <section className="catalogue-enquiry">
        <div className="container catalogue-enquiry-inner">
          <div>
            <span className="section-eyebrow">
              NEED HELP CHOOSING?
            </span>

            <h2>
              Let's Discuss
              <span> Your Requirement.</span>
            </h2>

            <p>
              Tell us about your business and the equipment
              you're looking for.
            </p>
          </div>

          <Link to="/contact" className="btn btn-primary">
            Make An Enquiry <FiArrowUpRight />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Products;
