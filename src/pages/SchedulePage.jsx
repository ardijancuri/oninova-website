import { useEffect, useMemo, useRef, useState } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { ArrowIcon, MotionTitle } from '../components/Icons';
import '../styles/schedule-case.css';

const serviceOptions = [
  'Software & Digital Product Development',
  'Business Platforms & CRM',
  'E-commerce & Digital Operations',
  'AI Automation & Services',
  'Website or Web App',
  'Product Strategy',
  'Experience Design',
];

const budgetOptions = [
  'Not sure yet',
  'Under 5k',
  '5k - 10k',
  '10k - 25k',
  '25k+',
];

const durationOptions = [
  { value: '15', label: '15 minutes' },
  { value: '30', label: '30 minutes' },
  { value: '60', label: '60 minutes' },
];

const fixedTimezone = 'Europe/Skopje';
const fixedTimezoneLabel = 'Skopje time';
const bookingSteps = [
  { label: 'Project', title: 'What are you working on?' },
  { label: 'Your details', title: 'How can we reach you?' },
  { label: 'Call time', title: 'When can we talk?' },
];
const lastStep = bookingSteps.length - 1;
const callDateFormatter = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' });

const getFixedTimezoneToday = () => {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: fixedTimezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));

  return `${values.year}-${values.month}-${values.day}`;
};

const createInitialForm = () => ({
  fullName: '',
  email: '',
  company: '',
  phone: '',
  serviceInterest: '',
  budgetRange: 'Not sure yet',
  preferredDate: '',
  preferredTime: '',
  durationMinutes: '30',
  timezone: fixedTimezone,
  website: '',
});

const noAvailability = { status: 'idle', times: [], message: '' };
const loadingAvailability = { status: 'loading', times: [], message: '' };

const inputClass = 'schedule-input';
const labelClass = 'schedule-label';

const SchedulePage = () => {
  const [formData, setFormData] = useState(createInitialForm);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [availability, setAvailability] = useState(noAvailability);
  const [availabilityAttempt, setAvailabilityAttempt] = useState(0);
  const headingRef = useRef(null);
  const focusedScreen = useRef(0);
  const minDate = useMemo(() => getFixedTimezoneToday(), []);
  const selectedDate = formData.preferredDate;
  const selectedDuration = formData.durationMinutes;
  const isSubmitting = status === 'submitting';
  const complete = status === 'success';
  const screen = complete ? bookingSteps.length : step;
  const { status: availabilityStatus, times: availableTimes, message: availabilityFeedback } = availability;
  const hasAvailableSelection = availabilityStatus === 'ready' && availableTimes.includes(formData.preferredTime);

  useEffect(() => {
    if (focusedScreen.current === screen) return;
    focusedScreen.current = screen;
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [screen]);

  useEffect(() => {
    if (!selectedDate || selectedDate < minDate) return undefined;

    const controller = new AbortController();
    const params = new URLSearchParams({
      date: selectedDate,
      durationMinutes: selectedDuration,
    });

    fetch(`/.netlify/functions/schedule?${params.toString()}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (controller.signal.aborted) return;

        if (!response.ok || !result.ok) {
          throw new Error(result.message || 'We could not load available times.');
        }

        const nextTimes = Array.isArray(result.availableTimes) ? result.availableTimes : [];
        setAvailability({
          status: 'ready',
          times: nextTimes,
          message: nextTimes.length ? '' : 'No times are available for this date. Try another date.',
        });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        setAvailability({ status: 'error', times: [], message: error.message || 'We could not load available times.' });
      });

    return () => controller.abort();
  }, [selectedDate, selectedDuration, minDate, availabilityAttempt]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (formData[name] === value) return;
    const changesAvailability = name === 'preferredDate' || name === 'durationMinutes';
    if (changesAvailability) {
      const date = name === 'preferredDate' ? value : selectedDate;
      setAvailability(date && date >= minDate ? loadingAvailability : noAvailability);
    }
    if (feedback) setFeedback('');
    setFormData((current) => ({
      ...current,
      [name]: value,
      ...(changesAvailability ? { preferredTime: '' } : {}),
    }));
  };

  const retryAvailability = () => {
    setAvailability(loadingAvailability);
    setFormData((current) => ({ ...current, preferredTime: '' }));
    setAvailabilityAttempt((attempt) => attempt + 1);
  };

  const goToStep = (nextStep) => {
    setFeedback('');
    setStep(nextStep);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (step < lastStep) {
      goToStep(step + 1);
      return;
    }

    if (!hasAvailableSelection) {
      setStatus('error');
      setFeedback(availabilityStatus === 'loading' ? 'Please wait while we check times for this date.' : 'Please choose an available time before sending the request.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/.netlify/functions/schedule', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          timezone: fixedTimezone,
          sourcePath: window.location.pathname,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.ok) {
        if (response.status === 409) retryAvailability();
        throw new Error(result.message || 'We could not send the request. Please try again.');
      }

      setStatus('success');
    } catch (error) {
      setStatus('error');
      setFeedback(error.message || 'We could not send the request. Please try again.');
    }
  };

  return (
    <div className="page-shell schedule-page">
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <section id="project-call" className="schedule-body page-container" aria-labelledby="schedule-heading">
          <header className="schedule-heading">
            <MotionTitle as="h1" id="schedule-heading" className="schedule-title" lines={['Book an intro call']} />
          </header>

          {complete ? (
            <div className="schedule-confirmation">
              <h2 ref={headingRef} tabIndex={-1} className="schedule-step-title">Request sent</h2>
              <p>We’ll email you at <strong>{formData.email}</strong> to confirm your call.</p>
            </div>
          ) : (
            <ol className="schedule-progress" role="list" aria-label="Booking progress">
              {bookingSteps.map(({ label }, index) => (
                <li key={label} aria-current={index === step ? 'step' : undefined} className={index < step ? 'is-complete' : undefined}>
                  <span className="schedule-step-number">{index + 1}</span>
                  <span>{label}</span>
                </li>
              ))}
            </ol>
          )}

          <form onSubmit={handleSubmit} className="schedule-form" aria-label="Project call request" aria-busy={isSubmitting} hidden={complete}>
            <div className="schedule-honeypot" aria-hidden="true">
              <label>
                Website
                <input
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  autoComplete="off"
                  tabIndex="-1"
                />
              </label>
            </div>

            <h2 id="schedule-step-title" ref={complete ? undefined : headingRef} tabIndex={-1} className="schedule-step-title">
              {bookingSteps[step].title}
            </h2>

            <fieldset className="schedule-fieldset" aria-labelledby="schedule-step-title" hidden={step !== 0} disabled={step !== 0 || complete}>
              <div className="schedule-fields schedule-project-fields">
                <label className="schedule-field">
                  <span className={labelClass}>What can we help with? *</span>
                  <select
                    name="serviceInterest"
                    value={formData.serviceInterest}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  >
                    <option value="" disabled>Choose a service</option>
                    {serviceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                </label>
                <label className="schedule-field">
                  <span className={labelClass}>Budget range</span>
                  <select name="budgetRange" value={formData.budgetRange} onChange={handleChange} className={inputClass}>
                    {budgetOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                </label>
              </div>
            </fieldset>

            <fieldset className="schedule-fieldset" aria-labelledby="schedule-step-title" hidden={step !== 1} disabled={step !== 1 || complete}>
              <div className="schedule-fields">
                <label className="schedule-field">
                  <span className={labelClass}>Full name *</span>
                  <input
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Your name"
                    autoComplete="name"
                    maxLength="120"
                    required
                  />
                </label>

                <label className="schedule-field">
                  <span className={labelClass}>Email *</span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="you@company.com"
                    autoComplete="email"
                    maxLength="254"
                    required
                  />
                </label>

                <label className="schedule-field">
                  <span className={labelClass}>Company <span>(optional)</span></span>
                  <input
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Company name"
                    autoComplete="organization"
                    maxLength="160"
                  />
                </label>

                <label className="schedule-field">
                  <span className={labelClass}>Phone <span>(optional)</span></span>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="+389 ..."
                    autoComplete="tel"
                    maxLength="80"
                  />
                </label>
              </div>
            </fieldset>

            <fieldset className="schedule-fieldset" aria-labelledby="schedule-step-title" hidden={step !== lastStep} disabled={step !== lastStep || isSubmitting || complete}>
              <p className="schedule-timezone">Times are shown in {fixedTimezoneLabel}.</p>
              <div className="schedule-fields schedule-time-fields">
                <label className="schedule-field">
                  <span className={labelClass}>Call length *</span>
                  <select
                    name="durationMinutes"
                    value={formData.durationMinutes}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  >
                    {durationOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                  </select>
                </label>

                <label className="schedule-field">
                  <span className={labelClass}>Preferred date *</span>
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    onInput={handleChange}
                    className={inputClass}
                    min={minDate}
                    required
                  />
                </label>

                <div className="schedule-field">
                  <label htmlFor="schedule-preferred-time" className={labelClass}>Preferred time *</label>
                  <select
                    id="schedule-preferred-time"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    className={inputClass}
                    disabled={availabilityStatus !== 'ready' || availableTimes.length === 0}
                    aria-busy={availabilityStatus === 'loading'}
                    aria-describedby={availabilityFeedback ? 'schedule-availability-feedback' : undefined}
                    required
                  >
                    <option value="">
                      {availabilityStatus === 'idle'
                        ? 'Choose a date first'
                        : availabilityStatus === 'loading'
                          ? 'Loading times'
                          : availabilityStatus === 'error'
                            ? 'Could not load times'
                            : availableTimes.length === 0
                              ? 'No times available'
                              : 'Select a time'}
                    </option>
                    {availableTimes.map((time) => <option key={time} value={time}>{time}</option>)}
                  </select>
                  {availabilityFeedback && (
                    <span id="schedule-availability-feedback" className="schedule-availability-feedback" role="status">{availabilityFeedback}</span>
                  )}
                  {availabilityStatus === 'error' && <button type="button" className="schedule-retry" onClick={retryAvailability}>Retry loading times</button>}
                </div>
              </div>
            </fieldset>

            {step === lastStep && hasAvailableSelection && (
              <section className="schedule-review" aria-labelledby="schedule-review-heading">
                <h3 id="schedule-review-heading">Review your request</h3>
                <dl>
                  <div><dt>Service</dt><dd>{formData.serviceInterest}</dd></div>
                  <div><dt>Contact</dt><dd>{formData.email}</dd></div>
                  <div>
                    <dt>Call time</dt>
                    <dd>{callDateFormatter.format(new Date(`${selectedDate}T00:00:00Z`))} at {formData.preferredTime} ({fixedTimezoneLabel}), {formData.durationMinutes} minutes</dd>
                  </div>
                </dl>
              </section>
            )}
            {feedback && <p className="schedule-feedback schedule-feedback-error" role="alert">{feedback}</p>}
            <div className="schedule-submit-row">
              {step > 0 && <button type="button" className="schedule-back" onClick={() => goToStep(step - 1)} disabled={isSubmitting}>Back</button>}
              <button type="submit" disabled={isSubmitting} className="schedule-submit">
                <span>{step < lastStep ? 'Continue' : isSubmitting ? 'Sending request' : 'Send request'}</span>
                <ArrowIcon />
              </button>
            </div>
          </form>
          <p className="schedule-contact">Prefer email? <a href="mailto:contact@oninova.net">contact@oninova.net</a></p>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SchedulePage;
