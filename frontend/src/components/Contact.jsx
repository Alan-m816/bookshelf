import React from "react";
import "./contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      <h2 className="contact-title">Contact Us</h2>
      <p className="contact-subtitle">
        Have questions, suggestions, or feedback? Reach out to us!
      </p>
      <form className="contact-form">
        <input
          className="contact-input"
          type="text"
          placeholder="Your Name"
          required
        />
        <input
          className="contact-input"
          type="email"
          placeholder="Your Email"
          required
        />
        <textarea
          className="contact-textarea"
          placeholder="Your Message"
          required
        />
        <button className="contact-btn" type="submit">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
