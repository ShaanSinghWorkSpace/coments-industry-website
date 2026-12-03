
import {
  FiMapPin,
  FiArrowUpRight,
} from "react-icons/fi";

import { contactInfo } from "../../data/contactData";

function LocationSection() {
  return (
    <section className="location-section">
      <div className="container">
        <div className="location-heading">
          <div>
            <span className="section-eyebrow">
              FIND US
            </span>

            <h2>Visit Coments Industry.</h2>
          </div>

          <p>
            Get in touch before visiting to confirm the
            factory location and availability.
          </p>
        </div>

        <div className="location-grid">
          <div className="location-details">
            <div className="location-icon">
              <FiMapPin />
            </div>

            <span className="section-eyebrow">
              FACTORY ADDRESS
            </span>

            <h3>{contactInfo.address}</h3>

            <p>{contactInfo.locationDescription}</p>

            {contactInfo.mapLink ? (
              <a
                href={contactInfo.mapLink}
                target="_blank"
                rel="noreferrer"
                className="location-directions"
              >
                Get directions <FiArrowUpRight />
              </a>
            ) : (
              <span className="location-unavailable">
                Directions link to be confirmed
              </span>
            )}
          </div>

          <div className="location-map">
            {contactInfo.mapEmbedUrl ? (
              <iframe
                src={contactInfo.mapEmbedUrl}
                title="Coments Industry factory location"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="map-placeholder">
                <FiMapPin />

                <h3>Factory location</h3>

                <p>
                  Map integration will be added once the
                  factory address is confirmed.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default LocationSection;
