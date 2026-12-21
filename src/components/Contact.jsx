"use client";

import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

export default function Contact() {
  const phone = "+918099048296";
  const whatsapp = "918099048296";
  const email = "perfectrecareservices@gmail.com";

  const address =
    "Shop No. 03, Ganesh Nagar Colony, Jalpally, Airport Road, Hyderabad";

  const mapLink =
    "https://www.google.com/maps/search/?api=1&query=Shop%20No.%2003%2C%20Ganesh%20Nagar%20Colony%2C%20Jalpally%2C%20Airport%20Road%2C%20Hyderabad";

  const whatsappLink = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    "Hello Perfect Recare Services, I would like to enquire about your services."
  )}`;

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-heading">
          <span className="section-tag">GET IN TOUCH</span>
          <h2>Let's Get Your Appliances Working Again.</h2>
          <p>
            Have a question or need a repair? Reach out to Perfect Recare
            Services. We're happy to hear from you.
          </p>
        </div>

        <div className="contact-grid">
          <a href={`tel:${phone}`} className="contact-card">
            <div className="contact-icon">
              <Phone size={23} />
            </div>
            <div>
              <h3>Call Us</h3>
              <p>+91 80990 48296</p>
            </div>
            <ArrowUpRight size={19} className="contact-arrow" />
          </a>

          <a
            href={`mailto:${email}`}
            className="contact-card"
          >
            <div className="contact-icon">
              <Mail size={23} />
            </div>
            <div>
              <h3>Email Us</h3>
              <p>{email}</p>
            </div>
            <ArrowUpRight size={19} className="contact-arrow" />
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <div className="contact-icon">
              <MessageCircle size={23} />
            </div>
            <div>
              <h3>WhatsApp</h3>
              <p>Send us a message</p>
            </div>
            <ArrowUpRight size={19} className="contact-arrow" />
          </a>

          <a
            href={mapLink}
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <div className="contact-icon">
              <MapPin size={23} />
            </div>
            <div>
              <h3>Our Location</h3>
              <p>{address}</p>
            </div>
            <ArrowUpRight size={19} className="contact-arrow" />
          </a>
        </div>

        <div className="contact-bottom">
          <div>
            <h3>Need appliance repair assistance?</h3>
            <p>Get in touch with us today.</p>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="contact-main-button"
          >
            Contact Us on WhatsApp
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}