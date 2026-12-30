import { footerLinks, profile } from '../data/portfolioData.js';

function Footer() {
  return (
    <footer className="bg-light-primary text-light-on-primary py-10 mt-auto">
      <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-headline text-title-lg text-light-on-primary">{profile.name}</span>
          <span className="font-body text-body-md text-light-on-primary-container">
            {profile.roleTitle}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-md text-light-on-primary/85 hover:text-light-on-primary transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </div>

        <p className="font-label text-label-sm text-light-on-primary-container tabular-nums">
          {profile.copyright}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
