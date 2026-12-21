
"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Phone,
  ShieldCheck,
  Clock3,
  Wind,
  Refrigerator,
  WashingMachine,
  Wrench,
  MessageCircle,
} from "lucide-react";

const phoneNumber = "919849788805";

const services = [
  { name: "AC Repair & Service", icon: Wind },
  { name: "Refrigerator Repair", icon: Refrigerator },
  { name: "Washing Machine", icon: WashingMachine },
  { name: "Electronics Repair", icon: Wrench },
];

export default function Hero() {
  const whatsappMessage = encodeURIComponent(
    "Hello Perfect Recare Services! I would like to enquire about your repair services."
  );

  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="hero-label">
            <span className="status-dot"></span>
            ELECTRONICS REPAIR & SOLUTIONS
          </div>

          <h1>
            Reliable Repairs.
            <br />
            <span>Right at Your Doorstep.</span>
          </h1>

          <p className="hero-description">
            From air conditioners and refrigerators to
            washing machines and other electronics,
            get dependable repair and maintenance
            services at your doorstep.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="primary-button">
              Explore Services <ArrowRight size={19} />
            </a>

            <a
              href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
          </div>

          <div className="hero-assurance">
            <span>
              <ShieldCheck size={17} />
              Professional Repairs
            </span>

            <span>
              <Clock3 size={17} />
              Convenient Scheduling
            </span>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="visual-circle"></div>

          <div className="appliance-panel">

            <div className="panel-heading">
              <span>PERFECT RECARE SERVICES</span>
              <span className="panel-dot"></span>
            </div>

            <h2>
              Complete care for your home appliances.
            </h2>

            <div className="appliance-grid">
              {services.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div className="appliance-card" key={index}>
                    <div className="appliance-icon">
                      <Icon size={32} strokeWidth={1.6} />
                    </div>

                    <span>{item.name}</span>
                  </div>
                );
              })}
            </div>

            <div className="panel-footer">
              <Wrench size={19} />
              <span>Electronics Repair & Solutions</span>
            </div>

          </div>

          <div className="floating-card">
            <div className="floating-icon">
              <Phone size={22} />
            </div>

            <div>
              <strong>Need a Repair?</strong>
              <span>We're just a call away.</span>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
