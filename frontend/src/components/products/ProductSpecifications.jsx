
function ProductSpecifications({ specifications = [] }) {
  if (!specifications.length) {
    return null;
  }

  return (
    <div className="product-specifications">
      {specifications.map((specification) => (
        <div
          className="product-specification-row"
          key={specification.label}
        >
          <span>{specification.label}</span>
          <strong>{specification.value}</strong>
        </div>
      ))}
    </div>
  );
}

export default ProductSpecifications;
