import { useState } from 'react';
import { profile } from '../data/portfolioData.js';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [formStatus, setFormStatus] = useState('');
  const [linkedinNotice, setLinkedinNotice] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const senderName = formData.name.trim() || 'there';
    setFormStatus(
      `Thank you, ${senderName}! Your message is ready to send to ${profile.email}.`,
    );
    setFormData(initialForm);
  }

  function handleLinkedinClick(event) {
    if (!profile.linkedinUrl) {
      event.preventDefault();
      setLinkedinNotice(
        `LinkedIn profile: ${profile.linkedinLabel} — placeholder link ready to connect to your live URL.`,
      );
    }
  }

  return (
    <section
      id="contact"
      className="reveal-section max-w-[1200px] mx-auto px-gutter-lg py-16 md:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
              Get in Touch
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              I am open to {profile.roleTitle} roles. Feel free to reach out directly or send a
              message using the form.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-lg p-gutter-md flex items-center gap-4 hover:border-light-secondary transition-colors duration-state-change"
            >
              <span className="w-10 h-10 rounded bg-light-surface-container-low text-light-secondary inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  mail
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface-variant">Email</span>
                <span className="font-body text-body-md text-light-primary">{profile.email}</span>
              </div>
            </a>

            <a
              href={profile.phoneHref}
              className="bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-lg p-gutter-md flex items-center gap-4 hover:border-light-secondary transition-colors duration-state-change"
            >
              <span className="w-10 h-10 rounded bg-light-surface-container-low text-light-secondary inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  call
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface-variant">Phone</span>
                <span className="font-body text-body-md text-light-primary tabular-nums">
                  {profile.phoneDisplay}
                </span>
              </div>
            </a>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-lg p-gutter-md flex items-center gap-4">
              <span className="w-10 h-10 rounded bg-light-surface-container-low text-light-secondary inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  location_on
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Location
                </span>
                <span className="font-body text-body-md text-light-primary">{profile.location}</span>
              </div>
            </div>

            <a
              href={profile.linkedinUrl || '#contact'}
              target={profile.linkedinUrl ? '_blank' : undefined}
              rel={profile.linkedinUrl ? 'noopener noreferrer' : undefined}
              onClick={handleLinkedinClick}
              className="bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-lg p-gutter-md flex items-center gap-4 hover:border-light-secondary transition-colors duration-state-change"
            >
              <span className="w-10 h-10 rounded bg-light-surface-container-low text-light-secondary inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  person
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  LinkedIn
                </span>
                <span className="font-body text-body-md text-light-primary">
                  {profile.linkedinLabel}
                </span>
              </div>
            </a>

            {linkedinNotice && (
              <p
                role="status"
                className="px-4 py-2.5 rounded bg-light-surface-container text-light-primary font-label text-label-md"
              >
                {linkedinNotice}
              </p>
            )}
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <form
            id="contact-form"
            onSubmit={handleSubmit}
            className="bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-lg p-gutter-lg md:p-gutter-xl shadow-[0_8px_24px_-4px_rgba(27,37,75,0.06)] flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-primary">Full Name</span>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded px-4 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/60 focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-container outline-none transition-colors duration-state-change"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-primary">Email Address</span>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded px-4 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/60 focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-container outline-none transition-colors duration-state-change"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-primary">Subject</span>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Role or project inquiry"
                className="w-full rounded px-4 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/60 focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-container outline-none transition-colors duration-state-change"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-primary">Message</span>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full rounded px-4 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/60 focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-container outline-none transition-colors duration-state-change"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Send Message</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  send
                </span>
              </button>

              {formStatus && (
                <p id="form-status" role="status" className="font-label text-label-md text-light-secondary">
                  {formStatus}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
