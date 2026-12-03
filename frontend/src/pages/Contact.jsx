
import ContactHero from "../components/contact/ContactHero";
import ContactInformation from "../components/contact/ContactInformation";
import EnquiryForm from "../components/contact/EnquiryForm";
import LocationSection from "../components/contact/LocationSection";

import "../styles/contact.css";

function Contact() {
  return (
    <main className="contact-page">
      <ContactHero />

      <section className="contact-main-section section">
        <div className="container contact-main-grid">
          <ContactInformation />
          <EnquiryForm />
        </div>
      </section>

      <LocationSection />
    </main>
  );
}

export default Contact;
