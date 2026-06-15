import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", description: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", description: "" });
  };

  return (
    <div className="contact-wrap">
      <div className="contact-box">
        <h2>Contact Us</h2>
        <p className="contact-sub">We'd love to hear from you!</p>
        {submitted && <p className="contact-success">✅ Message sent successfully!</p>}
        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <label>Email</label>
          <input
            type="email"
            placeholder="Your email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <label>Description</label>
          <textarea
            placeholder="Your message"
            rows={5}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;