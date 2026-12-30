import { technicalSkills } from '../data/portfolioData.js';

function Skills() {
  return (
    <section id="skills" className="reveal-section max-w-[1200px] mx-auto px-gutter-lg py-16 md:py-20">
      <div className="flex flex-col gap-3 mb-10">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
          Technical Skills
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
          Core languages, frameworks, databases, and developer tools I use to build modern web
          applications.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
        {technicalSkills.map((skill) => (
          <article
            key={skill.name}
            className="bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-lg p-gutter-md shadow-[0_8px_24px_-4px_rgba(27,37,75,0.05)] hover:border-light-secondary transition-colors duration-state-change flex flex-col gap-3"
          >
            <span className="w-9 h-9 rounded bg-light-surface-container-low text-light-secondary inline-flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {skill.icon}
              </span>
            </span>
            <div className="flex flex-col gap-0.5">
              <h3 className="font-headline text-title-md text-light-primary">{skill.name}</h3>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {skill.category}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
