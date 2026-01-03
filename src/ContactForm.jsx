import React from "react";

export default function ContactForm() {
  return (
    <section id="contact" className="contact container">
      <h2>Request a Quote</h2>

      <form>
        <input type="text" name="name" placeholder="Your name" required />
        <input type="tel" name="phone" placeholder="Phone number" required />
        <button type="submit">Request Callback</button>
      </form>

      <p>Call / WhatsApp: +254 720 475 664</p>
    </section>
  );
}
