import { useRef, useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';

const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

export default function App() {
  const recaptchaRef = useRef(null);
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  async function handleSubmit(e) {
    e.preventDefault();
    const token = recaptchaRef.current?.getValue();

    if (!token) {
      setStatus({ state: 'error', message: 'Please complete the reCAPTCHA.' });
      return;
    }

    setStatus({ state: 'loading', message: 'Verifying…' });

    try {
      const res = await fetch('/api/verify-recaptcha', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setStatus({ state: 'success', message: 'Verified successfully!' });
      } else {
        setStatus({
          state: 'error',
          message: data.error || data.message || 'Verification failed',
        });
      }
    } catch (err) {
      setStatus({ state: 'error', message: err.message });
    } finally {
      recaptchaRef.current?.reset();
    }
  }

  return (
    <main className="container">
      <h1>Google reCAPTCHA Demo</h1>
      <p className="subtitle">NestJS API + React</p>
      <form onSubmit={handleSubmit} className="form">
        {SITE_KEY ? (
          <ReCAPTCHA ref={recaptchaRef} sitekey={SITE_KEY} />
        ) : (
          <p className="warn">
            Missing <code>VITE_RECAPTCHA_SITE_KEY</code>. Set it in
            <code> web/.env</code>.
          </p>
        )}

        <button type="submit" disabled={status.state === 'loading' || !SITE_KEY}>
          {status.state === 'loading' ? 'Verifying…' : 'Submit'}
        </button>

        {status.message && (
          <p className={`status status-${status.state}`}>{status.message}</p>
        )}
      </form>
    </main>
  );
}
