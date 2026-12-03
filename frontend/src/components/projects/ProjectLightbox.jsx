
import { useEffect } from "react";
import {
  FiX,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

function ProjectLightbox({
  images,
  activeIndex,
  onClose,
  onChange,
}) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();

      if (event.key === "ArrowRight") {
        onChange((activeIndex + 1) % images.length);
      }

      if (event.key === "ArrowLeft") {
        onChange(
          (activeIndex - 1 + images.length) % images.length
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, images.length, onClose, onChange]);

  if (!images.length) return null;

  const currentImage = images[activeIndex];

  return (
    <div
      className="lightbox-overlay"
      onClick={onClose}
      role="presentation"
    >
      <button
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close image viewer"
      >
        <FiX />
      </button>

      <button
        className="lightbox-arrow lightbox-prev"
        onClick={(event) => {
          event.stopPropagation();
          onChange(
            (activeIndex - 1 + images.length) % images.length
          );
        }}
        aria-label="Previous image"
      >
        <FiChevronLeft />
      </button>

      <div
        className="lightbox-content"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={currentImage.src}
          alt={currentImage.alt}
        />

        <p>
          {activeIndex + 1} / {images.length}
        </p>
      </div>

      <button
        className="lightbox-arrow lightbox-next"
        onClick={(event) => {
          event.stopPropagation();
          onChange((activeIndex + 1) % images.length);
        }}
        aria-label="Next image"
      >
        <FiChevronRight />
      </button>
    </div>
  );
}

export default ProjectLightbox;
