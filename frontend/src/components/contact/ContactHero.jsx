
import { FiArrowDown } from "react-icons/fi";

function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="container contact-hero-inner">
        <span className="section-eyebrow">
          CONTACT / BUSINESS ENQUIRIES
        </span>

        <h1>
          Let's discuss
          <br />
          <span>your next project.</span>
        </h1>

        <p>
          Tell us what your business needs. Whether you're
          planning a new commercial kitchen, setting up a
          display counter or exploring refrigeration
          equipment, we're here to help.
        </p>

        <a href="#enquiry-form" className="contact-hero-link">
          Send an enquiry <FiArrowDown />
        </a>

        <div className="contact-hero-bottom">
          <span>COMENTS INDUSTRY</span>
          <span>ESTABLISHED 1992</span>
        </div>
      </div>
    </section>
  );
}

export default ContactHero;
