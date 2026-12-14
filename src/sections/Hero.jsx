import data from '../data/data.json';
import ImageSlot from '../components/ImageSlot';
import { EmailIcon, GithubIcon, LinkedinIcon } from '../components/icons';
import './Hero.css';

export default function Hero() {
  const { profile, hero, social } = data;

  return (
    <section className="hero-wrap">
      <div className="hero-blob hero-blob--a" />
      <div className="hero-blob hero-blob--b" />
      <div className="hero-grid">
        <div className="hero-text">
          <h1 className="hero-heading">
            {hero.heading}&nbsp;👋
          </h1>
          <p className="hero-bio">{hero.bio}</p>
          <a href="#about" className="hero-learn-more">
            {hero.learnMoreText}
          </a>
          <div className="hero-actions">
            <a href={hero.primaryCta.href} className="btn btn-primary btn-md">
              {hero.primaryCta.label}
            </a>
            <a className="btn btn-secondary btn-md" href={profile.resumeUrl} download>
              {hero.secondaryCta.label}
            </a>
          </div>
          <div className="hero-socials">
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

        <div className="hero-portrait">
          <div className="hero-avatar">
            <ImageSlot src={profile.heroPhoto} alt={profile.name} label="Headshot" />
          </div>
        </div>
      </div>
    </section>
  );
}
