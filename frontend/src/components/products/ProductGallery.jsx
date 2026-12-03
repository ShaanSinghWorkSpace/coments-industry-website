
import { useState } from "react";

function ProductGallery({ images = [], productName }) {
  const validImages = images.filter(Boolean);
  const [activeImage, setActiveImage] = useState(0);

  if (!validImages.length) {
    return (
      <div className="product-gallery-empty">
        Product image coming soon
      </div>
    );
  }

  return (
    <div className="product-gallery">
      <div className="product-gallery-main">
        <img
          src={validImages[activeImage]}
          alt={`${productName} view ${activeImage + 1}`}
        />
      </div>

      {validImages.length > 1 && (
        <div className="product-gallery-thumbnails">
          {validImages.map((image, index) => (
            <button
              type="button"
              key={`${image}-${index}`}
              className={`product-gallery-thumbnail ${
                activeImage === index ? "active" : ""
              }`}
              onClick={() => setActiveImage(index)}
              aria-label={`Show image ${index + 1}`}
              aria-pressed={activeImage === index}
            >
              <img src={image} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductGallery;
