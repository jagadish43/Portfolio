import { Mail, Phone, Linkedin, Github, Code, Send } from "lucide-react";
import EditorialSection from "../components/EditorialSection";
import data from "../data/data.json";
import { toPublicPath } from "../utils/publicPath";

const socialIcons = { linkedin: Linkedin, github: Github, code: Code };

export default function Contact() {
  const { phone, email, resumePath, whatsappNumber, socials } = data.contact;

  function handleSubmit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const text = ["Hello Jagadish,", "", "Email: " + fields.get("email"),
      "Contact: " + fields.get("contact"), "Message: " + fields.get("message")].join("\n");
    window.open("https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
  }

  return (
    <EditorialSection id="contact" title="Contact">
      <div className="contact-layout">
        <div>
          <div className="contact-method">
            <Mail className="portfolio-icon" aria-hidden="true" strokeWidth={1.5} />
            <div><h3>Email</h3><a href={"mailto:" + email}>{email}</a></div>
          </div>
          <div className="contact-method">
            <Phone className="portfolio-icon" aria-hidden="true" strokeWidth={1.5} />
            <div><h3>Phone</h3><a href={"tel:" + phone.replace(/\s+/g, "")}>{phone}</a></div>
          </div>
          <div className="portfolio-actions">
            {socials.map(({ link, label, icon }) => {
              const Icon = socialIcons[icon] ?? Code;
              return (
                <a key={label} className="portfolio-pill contact-social" href={link} target="_blank"
                  rel="noreferrer" aria-label={label} title={label}>
                  <Icon size={18} aria-hidden="true" />
                </a>
              );
            })}
            <a className="portfolio-pill portfolio-pill--sage" href={toPublicPath(resumePath)}
              target="_blank" rel="noreferrer">View Resume</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Send me a message</h3>
          <label>Email<input type="email" name="email" autoComplete="email" /></label>
          <label>Contact number<input type="tel" name="contact" autoComplete="tel" /></label>
          <label>Message<textarea name="message" rows={5} required /></label>
          <button className="portfolio-pill portfolio-pill--sage" type="submit">
            <Send size={17} aria-hidden="true" /> Send via WhatsApp
          </button>
        </form>
      </div>
    </EditorialSection>
  );
}
