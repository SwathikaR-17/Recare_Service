
"use client";

import { motion } from "framer-motion";
import {
  Wind,
  Snowflake,
  Refrigerator,
  WashingMachine,
  Settings,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "AC Repair & Servicing",
    description:
      "Reliable air conditioner repair and servicing to help keep your cooling system running smoothly.",
    icon: Wind,
    tag: "Air Conditioning",
  },
  {
    number: "02",
    title: "AC Installation",
    description:
      "Professional air conditioner installation for your home or workspace.",
    icon: Settings,
    tag: "Installation",
  },
  {
    number: "03",
    title: "AC Uninstallation",
    description:
      "Convenient air conditioner removal and uninstallation services.",
    icon: Wrench,
    tag: "Uninstallation",
  },
  {
    number: "04",
    title: "Refrigerator Repair",
    description:
      "Repair assistance for refrigerators to help restore their everyday functionality.",
    icon: Refrigerator,
    tag: "Refrigeration",
  },
  {
    number: "05",
    title: "Washing Machine Repair",
    description:
      "Repair services for washing machines to help get your laundry routine back on track.",
    icon: WashingMachine,
    tag: "Laundry Appliances",
  },
  {
    number: "06",
    title: "AMC & Electronics",
    description:
      "Annual maintenance contracts and repair solutions for other electronic appliances.",
    icon: Snowflake,
    tag: "Maintenance & More",
  },
];

export default function Services() {
  const phoneNumber = "919849788805";

  const handleServiceEnquiry = (service) => {
    const message = encodeURIComponent(
      `Hello Perfect Recare Services! I am interested in ${service}. Please share more details.`
    );

    window.open(
      `https://wa.me/${phoneNumber}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="services-section" id="services">
      <div className="services-container">

        <motion.div
          className="services-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">
            WHAT WE OFFER
          </div>

          <h2>
            Complete Care for
            <span> Your Appliances.</span>
          </h2>

          <p>
            From air conditioning solutions to everyday
            appliance repairs, Perfect Recare Services
            helps keep your home running smoothly.
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                className="service-card"
                key={service.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
              >
                <div className="service-card-top">
                  <span className="service-number">
                    {service.number}
                  </span>

                  <span className="service-icon">
                    <Icon size={27} strokeWidth={1.7} />
                  </span>
                </div>

                <div className="service-card-content">
                  <span className="service-tag">
                    {service.tag}
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>
                </div>

                <button
                  className="service-link"
                  onClick={() => handleServiceEnquiry(service.title)}
                >
                  Enquire Now
                  <ArrowUpRight size={18} />
                </button>
              </motion.article>
            );
          })}
        </div>

        <div className="services-bottom">
          <div>
            <h3>Need help with another appliance?</h3>
            <p>
              Get in touch with us for other electronics
              repair enquiries.
            </p>
          </div>

          <a
            href="https://wa.me/919849788805?text=Hello%20Perfect%20Recare%20Services!%20I%20have%20an%20enquiry%20about%20another%20appliance."
            target="_blank"
            rel="noopener noreferrer"
            className="services-contact-button"
          >
            Contact Us <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}
