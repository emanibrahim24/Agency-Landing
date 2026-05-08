// Contact.jsx — Form with inline validation and success state
import { useState, useId } from 'react';
import './Contact.css';

/* Validation helpers */
const validate = ({ name, email, message }) => {
  const errors = {};
  if (!name.trim())
    errors.name = 'Name is required.';
  if (!email.trim())
    errors.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = 'Please enter a valid email address.';
  if (!message.trim())
    errors.message = 'Message is required.';
  else if (message.trim().length < 10)
    errors.message = 'Message must be at least 10 characters.';
  return errors;
};

const INITIAL = { name: '', email: '', message: '' };

export default function Contact() {
  const uid = useId();                          // unique IDs for a11y
  const [fields,  setFields]  = useState(INITIAL);
  const [errors,  setErrors]  = useState({});
  const [touched, setTouched] = useState({});   // track blur per field
  const [status,  setStatus]  = useState('idle'); // idle | loading | success

  /* Re-validate whenever a field changes (only show error if touched) */
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...fields, [name]: value };
    setFields(updated);
    if (touched[name]) {
      setErrors(validate(updated));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(t => ({ ...t, [name]: true }));
    setErrors(validate(fields));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, message: true };
    setTouched(allTouched);
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    /* Simulate async send */
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setFields(INITIAL);
      setTouched({});
      setErrors({});
    }, 1200);
  };

  const handleReset = () => setStatus('idle');

  return (
    <section id="contact" className="contact">

      {/* Decorative strip */}
      <div className="contact__stripe" aria-hidden="true" />

      <div className="container contact__inner">

        {/* Left: copy */}
        <div className="contact__copy reveal">
          <p className="section-tag">Get In Touch</p>
          <h2 className="section-title">
            Ready to Start<br /><em>Something Great?</em>
          </h2>
          <p className="contact__desc">
            Drop us a message and we'll get back to you within 24 hours.
            Let's talk about your project, your goals, and how we can help.
          </p>

          {/* Contact info tiles */}
          <div className="contact__info">
            <div className="contact__info-item">
              <span className="contact__info-icon">✉</span>
              <span>hello@pixelcraft.studio</span>
            </div>
            <div className="contact__info-item">
              <span className="contact__info-icon">☎</span>
              <span>+1 (555) 000-1234</span>
            </div>
            <div className="contact__info-item">
              <span className="contact__info-icon">◎</span>
              <span>New York, NY — Remote Worldwide</span>
            </div>
          </div>
        </div>

        {/* Right: form */}
        <div className="contact__form-wrap reveal delay-2">
          {status === 'success' ? (
            /* ── Success state ── */
            <div className="contact__success" role="alert" aria-live="polite">
              <div className="contact__success-icon" aria-hidden="true">✓</div>
              <h3>Message sent successfully!</h3>
              <p>Thank you for reaching out. We'll be in touch within one business day.</p>
              <button className="btn btn--primary" onClick={handleReset}>
                Send Another
              </button>
            </div>
          ) : (
            <form
              className="contact__form"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Contact form"
            >
              {/* Name */}
              <div className={`form-group${errors.name && touched.name ? ' form-group--error' : ''}${touched.name && !errors.name ? ' form-group--valid' : ''}`}>
                <label htmlFor={`${uid}-name`} className="form-label">
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id={`${uid}-name`}
                  type="text"
                  name="name"
                  className="form-input"
                  placeholder="Jane Smith"
                  value={fields.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  autoComplete="name"
                  aria-describedby={errors.name && touched.name ? `${uid}-name-err` : undefined}
                  aria-invalid={!!(errors.name && touched.name)}
                />
                {errors.name && touched.name && (
                  <p id={`${uid}-name-err`} className="form-error" role="alert">
                    <span aria-hidden="true">⚠</span> {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className={`form-group${errors.email && touched.email ? ' form-group--error' : ''}${touched.email && !errors.email ? ' form-group--valid' : ''}`}>
                <label htmlFor={`${uid}-email`} className="form-label">
                  Email Address <span aria-hidden="true">*</span>
                </label>
                <input
                  id={`${uid}-email`}
                  type="email"
                  name="email"
                  className="form-input"
                  placeholder="jane@example.com"
                  value={fields.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  autoComplete="email"
                  aria-describedby={errors.email && touched.email ? `${uid}-email-err` : undefined}
                  aria-invalid={!!(errors.email && touched.email)}
                />
                {errors.email && touched.email && (
                  <p id={`${uid}-email-err`} className="form-error" role="alert">
                    <span aria-hidden="true">⚠</span> {errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className={`form-group${errors.message && touched.message ? ' form-group--error' : ''}${touched.message && !errors.message ? ' form-group--valid' : ''}`}>
                <label htmlFor={`${uid}-message`} className="form-label">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id={`${uid}-message`}
                  name="message"
                  className="form-input form-textarea"
                  placeholder="Tell us about your project…"
                  value={fields.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  rows={5}
                  aria-describedby={errors.message && touched.message ? `${uid}-message-err` : undefined}
                  aria-invalid={!!(errors.message && touched.message)}
                />
                {errors.message && touched.message && (
                  <p id={`${uid}-message-err`} className="form-error" role="alert">
                    <span aria-hidden="true">⚠</span> {errors.message}
                  </p>
                )}
                {/* Character count hint */}
                <p className="form-hint">
                  {fields.message.trim().length} / 10 characters minimum
                </p>
              </div>

              <button
                type="submit"
                className={`btn btn--primary contact__submit${status === 'loading' ? ' contact__submit--loading' : ''}`}
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  <><span className="spinner" aria-hidden="true" /> Sending…</>
                ) : (
                  <>Send Message <span className="btn__arrow" aria-hidden="true">→</span></>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
