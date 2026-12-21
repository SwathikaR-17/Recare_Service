"use client";

import { useState } from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  Phone,
  User,
  Wrench,
  MessageCircle,
} from "lucide-react";

export default function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    address: "",
    problem: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Hello Perfect Recare Services!

I would like to request a repair service.

Name: ${formData.name}
Phone: ${formData.phone}
Service: ${formData.service}
Preferred Date: ${formData.date || "Not specified"}
Preferred Time: ${formData.time || "Not specified"}
Address: ${formData.address}

Problem Description:
${formData.problem || "Not specified"}

Please contact me to confirm availability.
    `;

    const whatsappURL = `https://wa.me/919849788805?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="booking" className="booking-section">
      <div className="booking-container">
        <div className="booking-info">
          <span className="section-tag">BOOK A SERVICE</span>

          <h2>
            Need a Repair?
            <span> We're Here to Help.</span>
          </h2>

          <p>
            Tell us what appliance needs attention. Share your details
            and our team will get in touch to discuss your service request.
          </p>

          <div className="booking-benefits">
            <div>
              <div className="booking-benefit-icon">
                <Phone size={20} />
              </div>
              <div>
                <h4>Direct Communication</h4>
                <p>Connect with our service team directly.</p>
              </div>
            </div>

            <div>
              <div className="booking-benefit-icon">
                <CalendarDays size={20} />
              </div>
              <div>
                <h4>Preferred Scheduling</h4>
                <p>Share a date and time that works for you.</p>
              </div>
            </div>

            <div>
              <div className="booking-benefit-icon">
                <Wrench size={20} />
              </div>
              <div>
                <h4>Multiple Appliance Support</h4>
                <p>Get assistance for different home appliances.</p>
              </div>
            </div>
          </div>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          <h3>Request a Service</h3>
          <p className="booking-form-subtitle">
            Fill in your details and send your request.
          </p>

          <div className="booking-field">
            <label>Full Name *</label>
            <div className="booking-input-wrap">
              <User size={18} />
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="booking-field">
            <label>Phone Number *</label>
            <div className="booking-input-wrap">
              <Phone size={18} />
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9+\-\s]{10,15}"
                title="Please enter a valid phone number."
                required
              />
            </div>
          </div>

          <div className="booking-field">
            <label>Appliance / Service *</label>
            <div className="booking-input-wrap">
              <Wrench size={18} />
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Select a service</option>
                <option>AC Repair & Servicing</option>
                <option>AC Installation</option>
                <option>AC Uninstallation</option>
                <option>Refrigerator Repair</option>
                <option>Washing Machine Repair</option>
                <option>AMC</option>
                <option>Other Electronics</option>
              </select>
            </div>
          </div>

          <div className="booking-row">
            <div className="booking-field">
              <label>Preferred Date</label>
              <div className="booking-input-wrap">
                <CalendarDays size={18} />
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="booking-field">
              <label>Preferred Time</label>
              <div className="booking-input-wrap">
                <Clock size={18} />
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                >
                  <option value="">Select time</option>
                  <option>Morning</option>
                  <option>Afternoon</option>
                  <option>Evening</option>
                </select>
              </div>
            </div>
          </div>

          <div className="booking-field">
            <label>Service Address *</label>
            <div className="booking-input-wrap">
              <MapPin size={18} />
              <input
                type="text"
                name="address"
                placeholder="Enter your area and address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="booking-field">
            <label>Describe the Problem</label>
            <textarea
              name="problem"
              placeholder="Briefly describe the appliance issue..."
              value={formData.problem}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <button type="submit" className="booking-submit">
            <MessageCircle size={19} />
            Send Request on WhatsApp
          </button>

          <p className="booking-note">
            Your request will be sent through WhatsApp. Service availability
            will be confirmed by our team.
          </p>
        </form>
      </div>
    </section>
  );
}