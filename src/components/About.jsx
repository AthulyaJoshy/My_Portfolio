import { aboutHighlights, aboutParagraphs } from '../data/portfolioData.js';

function About() {
  return (
    <section
      id="about"
      className="reveal-section bg-light-surface-container-low/60 border-y border-light-outline-variant/30 py-16 md:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
              About Me
            </h2>
            {aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`font-body ${
                  paragraph.variant === 'body-lg' ? 'text-body-lg' : 'text-body-md'
                } text-light-on-surface-variant max-w-prose text-pretty`}
              >
                {paragraph.text}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {aboutHighlights.map((item) => (
              <article
                key={item.title}
                className="bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-lg p-gutter-lg shadow-[0_8px_24px_-4px_rgba(27,37,75,0.06)] flex items-start gap-4"
              >
                <span className="w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {item.icon}
                  </span>
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-title-md text-light-primary">{item.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
