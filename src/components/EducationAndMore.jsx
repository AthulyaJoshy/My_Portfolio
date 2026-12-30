import { certification, education, softSkills } from '../data/portfolioData.js';

function EducationAndMore() {
  return (
    <section
      id="education"
      className="reveal-section bg-light-surface-container-low/60 border-y border-light-outline-variant/30 py-16 md:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Education Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
            Education
          </h2>

          <div className="flex flex-col gap-4">
            {education.map((item) => (
              <article
                key={item.title}
                className="bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-lg p-gutter-lg shadow-[0_8px_24px_-4px_rgba(27,37,75,0.05)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-title-md text-light-primary">{item.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.institution}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-3 py-1 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-sm tabular-nums">
                    {item.year}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums">
                    {item.score}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Certifications & Soft Skills Column */}
        <div className="lg:col-span-5 flex flex-col gap-10">
          <div id="certifications" className="flex flex-col gap-6">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
              Certifications
            </h2>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-lg p-gutter-lg shadow-[0_8px_24px_-4px_rgba(27,37,75,0.06)] flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <span className="w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {certification.icon}
                  </span>
                </span>
                <span
                  role="status"
                  className="inline-flex items-center px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
                >
                  <span>{certification.status}</span>
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-title-lg text-light-primary">
                  {certification.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {certification.institution}
                </p>
                <p className="font-label text-label-sm text-light-secondary tabular-nums pt-1">
                  {certification.period}
                </p>
              </div>
            </article>
          </div>

          <div id="soft-skills" className="flex flex-col gap-6">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
              Soft Skills
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {softSkills.map((skill) => (
                <div
                  key={skill.label}
                  className="bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-lg px-4 py-3.5 flex items-center gap-3"
                >
                  <span
                    className="material-symbols-outlined text-[20px] text-light-secondary"
                    aria-hidden="true"
                  >
                    {skill.icon}
                  </span>
                  <span className="font-label text-label-lg text-light-primary">{skill.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EducationAndMore;
