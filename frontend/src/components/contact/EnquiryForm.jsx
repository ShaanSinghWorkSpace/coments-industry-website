
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { enquiryCategories } from "../../data/contactData";

function EnquiryForm() {
  const [searchParams] = useSearchParams();

  const productSlug = searchParams.get("product");

  const productName = productSlug
    ? productSlug
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    : "";

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    productInterest: "",
    message: productName
      ? `I am interested in: ${productName}. Please share more details.`
      : "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Browser validation runs before this handler.
    // No backend/email service is connected yet.
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      company: "",
      phone: "",
      email: "",
      productInterest: "",
      message: "",
    });

    setSubmitted(false);
  };

  return (
    <section className="enquiry-section" id="enquiry-form">
      <div className="enquiry-heading">
        <span className="section-eyebrow">
          BUSINESS ENQUIRY
        </span>

        <h2>
          Tell us what
          <br />
          you're looking for.
        </h2>

        <p>
          Share your requirements and the equipment you're
          interested in. Our team can follow up once the
          enquiry submission service is connected.
        </p>
      </div>

      <form
        className="enquiry-form"
        onSubmit={handleSubmit}
      >
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">
              Your name <span>*</span>
            </label>

            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
              minLength={2}
              maxLength={80}
              autoComplete="name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="company">
              Company name
            </label>

            <input
              id="company"
              type="text"
              name="company"
              placeholder="Your business or company"
              value={formData.company}
              onChange={handleChange}
              maxLength={100}
              autoComplete="organization"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="phone">
              Phone number <span>*</span>
            </label>

            <input
              id="phone"
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
              minLength={7}
              maxLength={20}
              pattern="[0-9+() -]{7,20}"
              title="Enter a valid phone number using digits and optional +, spaces, parentheses or hyphens."
              autoComplete="tel"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Email address <span>*</span>
            </label>

            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@company.com"
              value={formData.email}
              onChange={handleChange}
              required
              maxLength={120}
              autoComplete="email"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="productInterest">
            Product interest <span>*</span>
          </label>

          <select
            id="productInterest"
            name="productInterest"
            value={formData.productInterest}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select a product category
            </option>

            {enquiryCategories.map((category) => (
              <option value={category} key={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="message">
            Tell us about your requirements <span>*</span>
          </label>

          <textarea
            id="message"
            name="message"
            placeholder="Describe the equipment, quantity, dimensions or other requirements..."
            value={formData.message}
            onChange={handleChange}
            required
            minLength={10}
            maxLength={1500}
            rows={6}
          />

          <span className="form-character-count">
            {formData.message.length}/1500 characters
          </span>
        </div>

        <div className="enquiry-form-footer">
          <p>
            Fields marked * are required.
          </p>

          <button type="submit" className="enquiry-submit">
            Validate enquiry <span>↗</span>
          </button>
        </div>

        {submitted && (
          <div
            className="enquiry-feedback"
            role="status"
            aria-live="polite"
          >
            <strong>Your enquiry details are valid.</strong>

            <p>
              This is a frontend demonstration. Your information
              has not been sent or stored. Submission will be
              enabled after the client confirms the preferred
              email or backend integration.
            </p>
          </div>
        )}

        <button
          type="button"
          className="enquiry-reset"
          onClick={handleReset}
        >
          Clear form
        </button>
      </form>
    </section>
  );
}

export default EnquiryForm;
