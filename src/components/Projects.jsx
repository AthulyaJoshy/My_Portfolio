import { useState } from 'react';
import { projects } from '../data/portfolioData.js';

function Projects() {
  const [notice, setNotice] = useState('');

  function handlePlaceholderClick(event, label) {
    event.preventDefault();
    setNotice(`${label} — placeholder link ready to connect to your live URL.`);
  }

  return (
    <section
      id="projects"
      className="reveal-section max-w-[1200px] mx-auto px-gutter-lg py-16 md:py-20"
    >
      <div className="flex flex-col gap-3 mb-10">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
          Projects
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
          Selected academic and personal software development projects built with Python and web
          technologies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {projects.map((project) => (
          <article
            key={project.id}
            className="h-full bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-lg p-gutter-lg shadow-[0_8px_24px_-4px_rgba(27,37,75,0.06)] flex flex-col justify-between gap-6 hover:-translate-y-0.5 transition-transform duration-state-change"
          >
            <div className="flex flex-col gap-4">
              <header className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container inline-flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {project.icon}
                    </span>
                  </span>
                  <h3 className="font-headline text-title-lg text-light-primary">
                    {project.title}
                  </h3>
                </div>
                <span className="font-label text-label-sm px-3 py-1 rounded-full bg-light-surface-container-low text-light-secondary tabular-nums shrink-0">
                  {project.year}
                </span>
              </header>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {project.description}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <footer className="flex flex-wrap items-center gap-3 pt-4 border-t border-light-outline-variant/30">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    code
                  </span>
                  <span>GitHub</span>
                </a>
              ) : (
                <a
                  href="#projects"
                  onClick={(e) => handlePlaceholderClick(e, project.githubPlaceholder)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    code
                  </span>
                  <span>GitHub</span>
                </a>
              )}

              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-secondary-container hover:text-light-on-secondary-container font-label text-label-md transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    open_in_new
                  </span>
                  <span>Live Demo</span>
                </a>
              ) : (
                <a
                  href="#projects"
                  onClick={(e) => handlePlaceholderClick(e, project.liveDemoPlaceholder)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-secondary-container hover:text-light-on-secondary-container font-label text-label-md transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    open_in_new
                  </span>
                  <span>Live Demo</span>
                </a>
              )}
            </footer>
          </article>
        ))}
      </div>

      {notice && (
        <p
          id="project-link-notice"
          role="status"
          className="mt-4 px-4 py-2.5 rounded bg-light-surface-container text-light-primary font-label text-label-md"
        >
          {notice}
        </p>
      )}
    </section>
  );
}

export default Projects;
