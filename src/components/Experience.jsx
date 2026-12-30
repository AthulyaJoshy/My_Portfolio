import { experience } from '../data/portfolioData.js';

function Experience() {
  return (
    <section
      id="experience"
      className="reveal-section bg-light-surface-container-low/60 border-y border-light-outline-variant/30 py-16 md:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg">
        <div className="flex flex-col gap-3 mb-10">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
            Internship Experience
          </h2>
        </div>

        <article className="bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-lg p-gutter-lg md:p-gutter-xl shadow-[0_8px_24px_-4px_rgba(27,37,75,0.06)] flex flex-col gap-5">
          <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-light-outline-variant/30">
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-title-lg text-light-primary">{experience.title}</h3>
              <p className="font-label text-label-lg text-light-secondary">{experience.company}</p>
            </div>
            <span
              role="status"
              className="self-start sm:self-center inline-flex items-center px-3.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums"
            >
              <span>{experience.period}</span>
            </span>
          </header>

          <ul className="flex flex-col gap-3 font-body text-body-md text-light-on-surface-variant">
            {experience.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-[20px] text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {experience.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

export default Experience;
