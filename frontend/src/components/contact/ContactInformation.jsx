
import {
  FiPhone,
  FiMail,
  FiMessageCircle,
  FiMapPin,
  FiArrowUpRight,
} from "react-icons/fi";

import { contactInfo } from "../../data/contactData";

function ContactInformation() {
  const contactMethods = [
    {
      title: "Call our team",
      value: contactInfo.phone,
      href: contactInfo.phone
        ? `tel:${contactInfo.phone.replace(/\s/g, "")}`
        : "",
      icon: FiPhone,
    },
    {
      title: "Email enquiries",
      value: contactInfo.email,
      href: contactInfo.email
        ? `mailto:${contactInfo.email}`
        : "",
      icon: FiMail,
    },
    {
      title: "WhatsApp",
      value: contactInfo.whatsapp
        ? "Chat with our team"
        : "",
      href: contactInfo.whatsapp
        ? `https://wa.me/${contactInfo.whatsapp.replace(/\D/g, "")}`
        : "",
      icon: FiMessageCircle,
    },
  ];

  return (
    <section className="contact-information">
      <div className="contact-info-intro">
        <span className="section-eyebrow">
          GET IN TOUCH
        </span>

        <h2>
          Start a
          <br />
          conversation.
        </h2>

        <p>{contactInfo.introduction}</p>
      </div>

      <div className="contact-methods">
        {contactMethods.map((method) => {
          const Icon = method.icon;

          return (
            <div className="contact-method" key={method.title}>
              <div className="contact-method-icon">
                <Icon />
              </div>

              <div className="contact-method-content">
                <span>{method.title}</span>

                {method.href ? (
                  <a
                    href={method.href}
                    target={
                      method.title === "WhatsApp"
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      method.title === "WhatsApp"
                        ? "noreferrer"
                        : undefined
                    }
                  >
                    {method.value}
                    <FiArrowUpRight />
                  </a>
                ) : (
                  <p className="contact-unavailable">
                    Details to be confirmed
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ContactInformation;
