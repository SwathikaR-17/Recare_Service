
"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Award,
  Wrench,
  House,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
} from "lucide-react";

const highlights = [
  {
    icon: Wrench,
    title: "Professional Technician",
    description: "Skilled appliance repair and maintenance assistance.",
  },
  {
    icon: House,
    title: "Doorstep Convenience",
    description: "Repair assistance at your home, subject to service availability.",
  },
  {
    icon: ShieldCheck,
    title: "Multiple Appliance Solutions",
    description: "Support for ACs, refrigerators, washing machines and more.",
  },
];

const credentials = [
  {
    title: "Professional Certifications",
    description:
      "Details of the technician's certifications will be displayed here.",
  },
  {
    title: "Technical Training",
    description:
      "Verified technical training and qualifications will be added here.",
  },
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* SECTION INTRODUCTION */}

        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">
            GET TO KNOW US
          </div>

          <h2>
            Dedicated to Keeping
            <span> Your Home Running.</span>
          </h2>

          <p>
            Professional repair solutions backed by
            practical experience, technical knowledge
            and a commitment to dependable service.
          </p>
        </motion.div>

        {/* ABOUT CONTENT */}

        <div className="about-main">

          <motion.div
            className="about-visual"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-image-overlay">
              <div className="about-image-content">
                <span>PERFECT RECARE SERVICES</span>
                <h3>
                  Professional Care.
                  <br />
                  Practical Solutions.
                </h3>
              </div>
            </div>

            <div className="about-image-badge">
              <div className="about-badge-icon">
                <ShieldCheck size={25} />
              </div>
              <div>
                <strong>Professional Service</strong>
                <span>Appliance Repair & Solutions</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="about-small-label">
              ABOUT PERFECT RECARE
            </span>

            <h3>
              Your Appliances Deserve
              <span> Expert Attention.</span>
            </h3>

            <p>
              Perfect Recare Services provides repair,
              maintenance and installation solutions for
              a range of household appliances.
            </p>

            <p>
              Led by a professional technician, the
              business focuses on understanding appliance
              issues and providing practical repair
              solutions with convenient doorstep assistance.
            </p>

            <p>
              Whether it's an air conditioner that needs
              servicing, a refrigerator that needs attention
              or a washing machine that isn't working
              properly, we're here to help.
            </p>

            <div className="about-highlights">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="about-highlight" key={item.title}>
                    <div className="highlight-icon">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <a href="#contact" className="about-button">
              Get in Touch <ArrowUpRight size={18} />
            </a>
          </motion.div>

        </div>

        {/* CERTIFICATIONS */}

        <motion.div
          className="certifications-section"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="certifications-heading">
            <div>
              <span className="about-small-label">
                SKILLS & CREDENTIALS
              </span>

              <h3>
                Professional Training &
                <span> Certifications.</span>
              </h3>

              <p>
                A dedicated space to showcase the
                technician's verified certifications
                and professional training.
              </p>
            </div>

            <div className="certification-heading-icon">
              <Award size={35} />
            </div>
          </div>

          <div className="certifications-grid">
            {credentials.map((credential, index) => (
              <div className="certification-card" key={index}>
                <div className="certificate-icon">
                  <BadgeCheck size={27} />
                </div>

                <div>
                  <h4>{credential.title}</h4>
                  <p>{credential.description}</p>
                </div>

                <span className="credential-status">
                  Details coming soon
                </span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
