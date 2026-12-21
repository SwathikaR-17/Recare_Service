
import {
  House,
  Settings,
  CalendarCheck,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: House,
    title: "Doorstep Service",
    description: "Convenient home visits",
  },
  {
    icon: Settings,
    title: "AC Solutions",
    description: "Repair & installation",
  },
  {
    icon: CalendarCheck,
    title: "AMC Services",
    description: "Annual maintenance",
  },
  {
    icon: ShieldCheck,
    title: "Multi-brand Support",
    description: "Multiple appliance brands",
  },
];

export default function TrustBar() {
  return (
    <section className="trust-section" id="why-us">
      <div className="trust-container">

        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <div className="trust-item" key={index}>
              <div className="trust-icon">
                <Icon size={25} />
              </div>

              <div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
}
