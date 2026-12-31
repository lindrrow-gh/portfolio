import { profile } from "../data/portfolio";
import { ContactForm } from "./contact-form";
import { CopyEmail } from "./copy-email";
import { ProfileLinks } from "./site-chrome";

export function ContactSection() {
  return (
    <section
      aria-labelledby="contact-title"
      className="shell contact"
      id="contact"
    >
      <div className="contact-card flip">
        <div aria-hidden="true" className="orbit orbit-outer" />
        <div aria-hidden="true" className="orbit orbit-inner" />
        <div className="contact-copy">
          <h2 id="contact-title">
            Let’s build <span>something useful.</span>
          </h2>
          <p>
            I’m open to remote roles. Flutter is my strongest suit, and I’m happy
            to work in other languages too.
          </p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="contact-actions">
            <CopyEmail email={profile.email} />
            <nav aria-label="Contact links">
              <ProfileLinks />
            </nav>
          </div>
        </div>
        <ContactForm email={profile.email} />
      </div>
    </section>
  );
}
