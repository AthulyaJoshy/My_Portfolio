import { useState } from 'react';
import { heroMockupProjects, profile } from '../data/portfolioData.js';

function HeroProjectMockup() {
  const [activeId, setActiveId] = useState(heroMockupProjects[0].id);
  const active =
    heroMockupProjects.find((project) => project.id === activeId) ?? heroMockupProjects[0];

  return (
    <div className="bg-light-surface-container-low border border-light-outline-variant/40 rounded-xl p-gutter-md shadow-[0_12px_32px_-8px_rgba(27,37,75,0.08)]">
      <div className="bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-lg overflow-hidden">
        {/* Window Chrome */}
        <div className="bg-light-surface-container-low/80 border-b border-light-outline-variant/30 px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-light-secondary-container" />
          </div>
          <span className="font-mono text-[11px] text-light-on-surface-variant truncate">
            {active.windowTitle}
          </span>
          <span className="font-label text-[11px] px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container shrink-0">
            {active.badge}
          </span>
        </div>

        {/* Project Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Featured project preview"
          className="px-4 pt-3 flex items-center gap-2 border-b border-light-outline-variant/20 pb-3"
        >
          {heroMockupProjects.map((project) => {
            const isSelected = project.id === active.id;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(project.id)}
                className={`px-3 py-1.5 rounded-full font-label text-label-sm transition-colors duration-state-change ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {project.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Mockup Content */}
        <div className="p-4 flex flex-col gap-3.5 min-h-[250px] justify-between">
          {active.id === 'question-generator' ? (
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-secondary">
                  {active.sourceLabel}
                </span>
                <div className="rounded bg-light-surface-container-low/70 border border-light-outline-variant/30 px-3 py-2 font-body text-[13px] leading-relaxed text-light-on-surface-variant">
                  {active.sourceSnippet}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm text-light-primary">
                  {active.outputLabel}
                </span>
                {active.items.map((item, idx) => (
                  <div
                    key={item.text}
                    className="rounded border border-light-outline-variant/40 bg-light-surface-container-lowest px-3 py-2.5 flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-[11px] text-light-secondary tabular-nums">
                        Q{idx + 1} · {item.type}
                      </span>
                      <span className="font-label text-[11px] px-2 py-0.5 rounded-full bg-light-surface-container-low text-light-primary">
                        {item.difficulty}
                      </span>
                    </div>
                    <p className="font-body text-[13px] leading-snug text-light-on-surface">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-sm text-light-secondary">
                {active.sourceLabel}
              </span>
              <div className="rounded border border-light-outline-variant/40 overflow-hidden">
                {active.rows.map((row, idx) => (
                  <div
                    key={row.subject}
                    className={`px-3 py-2.5 flex items-center justify-between gap-3 ${
                      idx !== active.rows.length - 1 ? 'border-b border-light-outline-variant/25' : ''
                    }`}
                  >
                    <span className="font-body text-[13px] text-light-on-surface">
                      {row.subject}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-[12px] text-light-on-surface-variant tabular-nums">
                        {row.score}
                      </span>
                      <span className="font-label text-[11px] px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container">
                        {row.grade}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded bg-light-surface-container-low px-3 py-2.5 flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {active.summary.label}
                </span>
                <span className="font-headline text-title-md text-light-primary tabular-nums">
                  {active.summary.value}
                </span>
              </div>
            </div>
          )}

          <div className="pt-2.5 border-t border-light-outline-variant/25 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-label text-[12px] text-light-on-surface-variant">
              <span className="material-symbols-outlined text-[15px] text-light-secondary" aria-hidden="true">
                check_circle
              </span>
              <span>{active.footerMeta}</span>
            </span>
            <span className="font-label text-[11px] text-light-on-surface-variant/80">
              Preview mockup
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const [quickNotice, setQuickNotice] = useState('');

  function handlePlaceholderClick(event, label) {
    event.preventDefault();
    setQuickNotice(`${label} — ready to connect in src/data/portfolioData.js.`);
  }

  return (
    <section
      id="home"
      className="max-w-[1200px] mx-auto px-gutter-lg pt-12 pb-16 md:pt-20 md:pb-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <span
            role="status"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
          >
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              location_on
            </span>
            <span>
              {profile.availabilityBadge} · {profile.location}
            </span>
          </span>

          <div className="flex flex-col gap-3">
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-primary text-balance">
              {profile.name}
            </h1>
            <p className="font-headline text-headline-lg-mobile md:text-headline-md text-light-secondary">
              {profile.roleTitle}
            </p>
          </div>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            {profile.heroSummary}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>View My Work</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_downward
              </span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Contact Me</span>
            </a>
          </div>

          {/* Quick Links: GitHub, LinkedIn, Résumé */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {profile.githubUrl ? (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-secondary-container hover:text-light-on-secondary-container font-label text-label-md transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  code
                </span>
                <span>GitHub</span>
              </a>
            ) : (
              <a
                href="#home"
                onClick={(e) => handlePlaceholderClick(e, 'GitHub profile link')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-secondary-container hover:text-light-on-secondary-container font-label text-label-md transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  code
                </span>
                <span>GitHub</span>
              </a>
            )}

            {profile.linkedinUrl ? (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-secondary-container hover:text-light-on-secondary-container font-label text-label-md transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  person
                </span>
                <span>LinkedIn</span>
              </a>
            ) : (
              <a
                href="#home"
                onClick={(e) => handlePlaceholderClick(e, `LinkedIn profile (${profile.linkedinLabel})`)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-secondary-container hover:text-light-on-secondary-container font-label text-label-md transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  person
                </span>
                <span>LinkedIn</span>
              </a>
            )}

            {profile.resumeUrl ? (
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-secondary-container hover:text-light-on-secondary-container font-label text-label-md transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  download
                </span>
                <span>Résumé</span>
              </a>
            ) : (
              <a
                href="#home"
                onClick={(e) => handlePlaceholderClick(e, 'Résumé PDF download')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-secondary-container hover:text-light-on-secondary-container font-label text-label-md transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  download
                </span>
                <span>Résumé</span>
              </a>
            )}
          </div>

          {quickNotice && (
            <p
              role="status"
              className="px-4 py-2 rounded bg-light-surface-container text-light-primary font-label text-label-sm"
            >
              {quickNotice}
            </p>
          )}
        </div>

        <div className="lg:col-span-5">
          <HeroProjectMockup />
        </div>
      </div>
    </section>
  );
}

export default Hero;
