import React from "react";
import "../Contact.css";

export default function Contact() {
  return (
    <div className="contact">
      <h1>Contact</h1>

      <h2>📞 Phone</h2>
      <p>+91 - 943333221177</p>

      <h2>📧 Email</h2>
      <p>rgobi094@gmail.com</p>

      <h2>💼 LinkedIn</h2>
      <p>
        <a href="https://linkedin.com/in/rgobi" target="_blank">
          linkedin.com/in/yourprofile
        </a>
      </p>

      <h2>💬 WhatsApp</h2>
      <p>
        <a href="https://wa.me/919344221177" target="_blank">
          Chat on WhatsApp
        </a>
      </p>
    </div>
  );
}
