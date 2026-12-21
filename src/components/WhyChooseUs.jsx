
"use client";

import { motion } from "framer-motion";
import {
  Award,
  House,
  Settings,
  Clock,
  ShieldCheck,
  Headset,
  ArrowUpRight,
} from "lucide-react";

const reasons = [
  {
    icon: Award,
    number: "01",
    title: "Professional Expertise",
    description:
      "Appliance repair and maintenance handled by a professional technician.",
  },
  {
    icon: House,
    number: "02",
    title: "Doorstep Convenience",
    description:
      "Get appliance repair assistance at your home without the hassle of transporting heavy appliances.",
  },
  {
    icon: Settings,
    number: "03",
    title: "Multiple Brand Support",
    description:
      "Repair assistance for appliances from several leading brands.",
  },
  {
    icon: Clock,
    number: "04",
    title: "Convenient Scheduling",
    description:
      "Discuss your requirements and arrange a suitable service appointment.",
  },
  {
    icon: ShieldCheck,
    number: "05",
    title: "Technical Knowledge",
    description:
      "Professional skills and technical training supported by relevant certifications.",
  },
  {
    icon: Headset,
    number: "06",
    title: "Direct Communication",
    description:
      "Speak directly with the service provider about your appliance and repair requirements.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why-section" id="why-us">
      <div className="why-container">

        <motion.div
          className="why-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="why-label">WHY PERFECT RECARE?</span>

          <h2>
            Service You Can
            <span> Count On.</span>
          </h2>

          <p>
            We focus on professional appliance care,
            convenient home visits and straightforward
            communication throughout your service enquiry.
          </p>
        </motion.div>

        <div className="why-grid">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <motion.div
                className="why-card"
                key={reason.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
              >
                <div className="why-card-top">
                  <div className="why-icon">
                    <Icon size={25} />
                  </div>

                  <span>{reason.number}</span>
                </div>

                <h3>{reason.title}</h3>

                <p>{reason.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
