
import { useState } from 'react';

const field =
  'w-full bg-transparent border border-[var(--line)] rounded-xl p-3 outline-none focus:border-blue-500 transition-colors disabled:opacity-50';

export default function Contact() {
  const [d, setD] = useState({
    name: '',
    email: '',
    message: '',
    code: '',
    website: ''
  });

  const [challengeId, setChallengeId] = useState('');
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState('');
  const [busy, setBusy] = useState(false);

  const verified = Boolean(challengeId);

  const update = key => event => {
    const value = event.target.value;

    setD(prev => ({
      ...prev,
      [key]: value,
      ...(key === 'email' ? { code: '' } : {})
    }));

    if (key === 'email') {
      setChallengeId('');
      setStatus('');
      setStatusType('');
    }
  };

  const showStatus = (message, type = 'info') => {
    setStatus(message);
    setStatusType(type);
  };

  const submit = async event => {
    event.preventDefault();

    if (busy) return;

    if (!navigator.onLine) {
      showStatus('Please check your internet connection.', 'error');
      return;
    }

    setBusy(true);
    showStatus('Please wait...', 'info');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...d,
          action: verified ? 'verify' : 'request',
          challengeId
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || 'Unable to process your request.'
        );
      }

      if (!verified) {
        if (!result.challengeId) {
          throw new Error('Invalid verification response.');
        }

        setChallengeId(result.challengeId);

        showStatus(
          result.message || 'Verification code sent to your email.',
          'success'
        );
      } else {
        showStatus(
          result.message || 'Message sent successfully!',
          'success'
        );

        setD({
          name: '',
          email: '',
          message: '',
          code: '',
          website: ''
        });

        setChallengeId('');
      }
    } catch (error) {
      showStatus(
        error.message || 'Network error. Please try again.',
        'error'
      );
    } finally {
      setBusy(false);
    }
  };

  const resetVerification = () => {
    setChallengeId('');

    setD(prev => ({
      ...prev,
      code: ''
    }));

    showStatus('You can now edit your contact details.', 'info');
  };

  return (
    <section className="w-full">
      <form
        onSubmit={submit}
        className="glass p-5 sm:p-6 grid gap-4 rounded-2xl"
        noValidate={false}
      >
        {/* Name */}
        <div className="grid gap-2">
          <label className="text-sm font-medium" htmlFor="contact-name">
            Your Name
          </label>

          <input
            id="contact-name"
            className={field}
            type="text"
            name="name"
            placeholder="Enter your name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={80}
            value={d.name}
            disabled={busy || verified}
            onChange={update('name')}
          />
        </div>

        {/* Email */}
        <div className="grid gap-2">
          <label className="text-sm font-medium" htmlFor="contact-email">
            Email Address
          </label>

          <input
            id="contact-email"
            className={field}
            type="email"
            name="email"
            placeholder="example@gmail.com"
            autoComplete="email"
            required
            maxLength={254}
            value={d.email}
            disabled={busy}
            onChange={update('email')}
          />

          <p className="text-xs text-[var(--muted)]">
            Your email will be verified before your message is delivered.
          </p>
        </div>

        {/* Message */}
        <div className="grid gap-2">
          <label className="text-sm font-medium" htmlFor="contact-message">
            Your Message
          </label>

          <textarea
            id="contact-message"
            className={field}
            name="message"
            rows={5}
            placeholder="Tell me about your project or inquiry..."
            required
            minLength={10}
            maxLength={3000}
            value={d.message}
            disabled={busy || verified}
            onChange={update('message')}
          />

          <p className="text-xs text-right text-[var(--muted)]">
            {d.message.length}/3000
          </p>
        </div>

        {/* Honeypot anti-spam field */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: 1,
            height: 1,
            overflow: 'hidden',
            clip: 'rect(0, 0, 0, 0)'
          }}
        >
          <label htmlFor="contact-website">
            Leave this field empty
          </label>

          <input
            id="contact-website"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={d.website}
            onChange={update('website')}
          />
        </div>

        {/* OTP verification */}
        {verified && (
          <div className="grid gap-3 border border-[var(--line)] rounded-xl p-4">
            <div>
              <h3 className="font-semibold">
                Verify Your Email
              </h3>

              <p className="text-sm text-[var(--muted)] mt-1">
                Enter the six-digit verification code sent to your inbox.
              </p>
            </div>

            <input
              className={field}
              type="text"
              name="otp"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{6}"
              minLength={6}
              maxLength={6}
              placeholder="000000"
              aria-label="Six-digit verification code"
              required
              value={d.code}
              disabled={busy}
              onChange={update('code')}
            />

            <button
              type="button"
              onClick={resetVerification}
              disabled={busy}
              className="text-sm text-blue-500 text-left hover:underline disabled:opacity-50"
            >
              Change details
            </button>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={busy}
          className="btn primary justify-center w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {busy ? (
            <span className="flex items-center justify-center gap-2">
              <span className="animate-spin">⏳</span>
              Processing...
            </span>
          ) : verified ? (
            'Verify & Send Message →'
          ) : (
            'Verify Email & Continue →'
          )}
        </button>

        {/* Status */}
        {status && (
          <div
            role="status"
            aria-live="polite"
            className={`text-sm rounded-lg p-3 ${
              statusType === 'success'
                ? 'text-green-500 bg-green-500/10'
                : statusType === 'error'
                  ? 'text-red-500 bg-red-500/10'
                  : 'text-[var(--muted)] bg-white/5'
            }`}
          >
            {status}
          </div>
        )}

        <p className="text-xs text-center text-[var(--muted)]">
          Your contact information is used only to respond to your inquiry.
        </p>
      </form>
    </section>
  );
}
