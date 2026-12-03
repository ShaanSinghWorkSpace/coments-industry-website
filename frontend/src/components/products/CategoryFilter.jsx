
import { productCategories } from "../../data/products";

function CategoryFilter({ activeCategory, onCategoryChange }) {
  return (
    <div className="product-category-filter" aria-label="Filter products by category">
      {productCategories.map((category) => (
        <button
          type="button"
          key={category}
          className={`category-filter-btn ${
            activeCategory === category ? "active" : ""
          }`}
          onClick={() => onCategoryChange(category)}
          aria-pressed={activeCategory === category}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
