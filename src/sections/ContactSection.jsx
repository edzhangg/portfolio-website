import data from '../data/data.json';
import { EmailIcon, GithubIcon, LinkedinIcon } from '../components/icons';
import './ContactSection.css';

export default function ContactSection() {
  const { profile, social, contact } = data;

  return (
    <section id="contact" className="section container contact-section">
      <div className="section-label">{contact.heading}</div>
      <div className="contact-body">
        <div className="contact-actions">
          <a className="btn btn-secondary btn-md" href={social.email}>
            <EmailIcon width={16} height={16} />
            {social.emailDisplay}
          </a>
          <a
            className="btn btn-secondary btn-md"
            href={social.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <LinkedinIcon width={16} height={16} />
            LinkedIn
          </a>
        </div>
      </div>

      <div className="contact-footer">
        <span className="contact-footer-name">
          <b>{profile.wordmark}</b>
          <br />
          MScAC Student @ University of Toronto
        </span>
        <div className="contact-footer-icons">
          <a className="social-icon" href={social.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubIcon width={16} height={16} />
          </a>
          <a className="social-icon" href={social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedinIcon width={16} height={16} />
          </a>
          <a className="social-icon" href={social.email} aria-label="Email">
            <EmailIcon width={16} height={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
