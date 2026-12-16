import { useEffect, useId, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { COMPANY } from '../data/company';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS_PATTERN = /\d/g;

function validateForm(values) {
  const errors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid business or personal email address.';
  }

  const digitCount = (values.phone.match(PHONE_DIGITS_PATTERN) || []).length;
  if (digitCount < 7 || digitCount > 15) {
    errors.phone = 'Please enter a valid contact number (7 to 15 digits).';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share brief project details (at least 10 characters).';
  }

  return errors;
}

export default function ContactForm({
  compact = false,
  initialSubject = '',
  initialMessage = '',
  onSuccess
}) {
  const baseId = useId();
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    service: initialSubject,
    message: initialMessage
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      service: initialSubject || prev.service,
      message: initialMessage || prev.message
    }));
  }, [initialSubject, initialMessage]);

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (status === 'error') {
      setStatus('idle');
      setServerError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setServerError('');

    try {
      const response = await fetch(COMPANY.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          service: values.service.trim() || 'General Project Enquiry',
          message: values.message.trim()
        })
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus('success');
      setValues({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
      setErrors({});
      if (onSuccess) onSuccess();
    } catch {
      setStatus('error');
      setServerError(
        `Unable to submit online right now. Please email ${COMPANY.email} or call ${COMPANY.phoneDisplay}.`
      );
    }
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit} noValidate>
      <div className={compact ? 'form-grid' : 'form-row-2'}>
        <div className="field">
          <label className="field__label" htmlFor={`${baseId}-name`}>
            Full Name <span className="field__req">*</span>
          </label>
          <input
            id={`${baseId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            value={values.name}
            onChange={handleChange('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${baseId}-name-err` : undefined}
            className={`field__input ${errors.name ? 'field__input--error' : ''}`}
            required
          />
          {errors.name && (
            <span id={`${baseId}-name-err`} className="field__error">
              {errors.name}
            </span>
          )}
        </div>

        <div className="field">
          <label className="field__label" htmlFor={`${baseId}-email`}>
            Work or Personal Email <span className="field__req">*</span>
          </label>
          <input
            id={`${baseId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={values.email}
            onChange={handleChange('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${baseId}-email-err` : undefined}
            className={`field__input ${errors.email ? 'field__input--error' : ''}`}
            required
          />
          {errors.email && (
            <span id={`${baseId}-email-err`} className="field__error">
              {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className={compact ? 'form-grid' : 'form-row-2'}>
        <div className="field">
          <label className="field__label" htmlFor={`${baseId}-phone`}>
            Phone / WhatsApp Number <span className="field__req">*</span>
          </label>
          <input
            id={`${baseId}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={values.phone}
            onChange={handleChange('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${baseId}-phone-err` : undefined}
            className={`field__input ${errors.phone ? 'field__input--error' : ''}`}
            required
          />
          {errors.phone && (
            <span id={`${baseId}-phone-err`} className="field__error">
              {errors.phone}
            </span>
          )}
        </div>

        <div className="field">
          <label className="field__label" htmlFor={`${baseId}-service`}>
            Service / Subject
          </label>
          <input
            id={`${baseId}-service`}
            name="service"
            type="text"
            placeholder="Web App, AI Automation, Mobile, SEO..."
            value={values.service}
            onChange={handleChange('service')}
            className="field__input"
          />
        </div>
      </div>

      <div className="field">
        <label className="field__label" htmlFor={`${baseId}-message`}>
          Project Requirements <span className="field__req">*</span>
        </label>
        <textarea
          id={`${baseId}-message`}
          name="message"
          rows={compact ? 3 : 4}
          placeholder="Tell us about your objectives, timeline, or technical requirements..."
          value={values.message}
          onChange={handleChange('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${baseId}-message-err` : undefined}
          className={`field__textarea ${errors.message ? 'field__textarea--error' : ''}`}
          required
        />
        {errors.message && (
          <span id={`${baseId}-message-err`} className="field__error">
            {errors.message}
          </span>
        )}
      </div>

      {status === 'success' && (
        <div className="form-alert form-alert--success" role="status">
          <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <div>
            <strong>Enquiry received.</strong> Our engineering team will review your requirements
            and respond shortly.
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="form-alert form-alert--error" role="alert">
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <div>{serverError}</div>
        </div>
      )}

      <button
        type="submit"
        className="btn btn--primary btn--lg"
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? (
          <>
            <Loader2 size={17} className="spin" aria-hidden="true" />
            <span>Sending Enquiry...</span>
          </>
        ) : (
          <>
            <Send size={16} aria-hidden="true" />
            <span>Submit Project Enquiry</span>
          </>
        )}
      </button>
    </form>
  );
}
