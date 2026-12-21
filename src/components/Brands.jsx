
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const brands = [
  { name: "DAIKIN", category: "Air Conditioning", style: "daikin" },
  { name: "VOLTAS", category: "Cooling Solutions", style: "voltas" },
  { name: "BLUE STAR", category: "Air Conditioning", style: "bluestar" },
  { name: "O GENERAL", category: "Air Conditioning", style: "general" },
  { name: "MITSUBISHI", category: "Electronics & AC", style: "mitsubishi" },
  { name: "LG", category: "Home Appliances", style: "lg" },
  { name: "SAMSUNG", category: "Home Appliances", style: "samsung" },
  { name: "Carrier", category: "Air Conditioning", style: "carrier" },
];

export default function Brands() {
  return (
    <section className="brands-section" id="brands">
      <div className="brands-container">

        <motion.div
          className="brands-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">
            BRANDS WE WORK WITH
          </div>

          <h2>
            Expertise Across
            <span> Leading Brands.</span>
          </h2>

          <p>
            We provide repair and maintenance assistance
            for appliances from several well-known brands.
            Get in touch to check support for your model.
          </p>
        </motion.div>

        <div className="brands-grid">
          {brands.map((brand, index) => (
            <motion.div
              className="brand-card"
              key={brand.style}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.07,
              }}
            >
              <div className={`brand-wordmark ${brand.style}`}>
                {brand.name}
              </div>

              <div className="brand-card-footer">
                <span>{brand.category}</span>
                <CheckCircle2 size={17} />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="brands-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="brands-note-content">
            <div className="brands-note-icon">
              <CheckCircle2 size={24} />
            </div>

            <div>
              <h3>Don't see your appliance brand?</h3>
              <p>
                Contact us to enquire about repair
                support for your appliance.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/919849788805?text=Hello%20Perfect%20Recare%20Services!%20I%20want%20to%20check%20whether%20you%20service%20my%20appliance%20brand."
            target="_blank"
            rel="noopener noreferrer"
            className="brands-contact-button"
          >
            Ask Us <ArrowUpRight size={18} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
