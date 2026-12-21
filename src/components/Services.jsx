import {
  Wind,
  Refrigerator,
  WashingMachine,
  Settings,
  Snowflake,
  Wrench,
} from "lucide-react";

const services = [
  {
    icon: Wind,
    title: "AC Repair & Servicing",
    description:
      "Reliable air conditioner servicing, troubleshooting and repair.",
  },
  {
    icon: Settings,
    title: "AC Installation",
    description:
      "Professional installation to help your AC work efficiently.",
  },
  {
    icon: Snowflake,
    title: "AC Uninstallation",
    description:
      "Safe and careful removal of your existing air conditioner.",
  },
  {
    icon: Refrigerator,
    title: "Refrigerator Repair",
    description:
      "Repair support for common refrigerator issues and cooling problems.",
  },
  {
    icon: WashingMachine,
    title: "Washing Machine Repair",
    description:
      "Troubleshooting and repair for washing machine problems.",
  },
  {
    icon: Wrench,
    title: "AMC & Other Electronics",
    description:
      "Annual maintenance support and repair for other electronic appliances.",
  },
];

export default function Services() {
  const whatsappNumber = "918099048296";
  const message =
    "Hello, I would like to enquire about your appliance repair services.";

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <div className="services-heading">
          <span className="section-tag">WHAT WE OFFER</span>
          <h2>Our Repair Services</h2>
          <p>
            Professional repair and maintenance solutions for your home
            appliances, delivered with care and expertise.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div className="service-card" key={index}>
                <div className="service-icon">
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="services-cta">
          <p>Need help with an appliance?</p>
          <a href={whatsappLink} target="_blank" rel="noreferrer">
            Request a Repair
          </a>
        </div>
      </div>
    </section>
  );
}