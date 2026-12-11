import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { consoleApi, session } from '../../api';
import { Alert, Field, useAction } from '../../ui';

type LoginResult =
  | { status: 'ok'; token: string; devCode?: undefined }
  | { status: 'mfa_required'; devCode?: string }
  | { status: 'mfa_enrolment_required'; secret: string; otpauthUrl: string; devCode?: string };

/** Password, then the authenticator code. First login sets up the authenticator (MFA is mandatory for staff). */
export default function ConsoleLogin() {
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<LoginResult | null>(null);
  const act = useAction();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    act.run(async () => {
      const r = await consoleApi.post<LoginResult>('/login', { email, password, ...(step ? { code } : {}) });
      if (r.status === 'ok') {
        session.setConsole(r.token);
        nav('/console');
      } else {
        setStep(r);
        setCode('');
      }
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900 px-4">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-lg bg-white p-6 shadow-xl">
        <div>
          <h1 className="text-lg font-semibold">EduSaaS Console</h1>
          <p className="text-sm text-slate-500">Staff only. Every action is recorded.</p>
        </div>
        {!step ? (
          <>
            <Field label="Work email"><input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoFocus /></Field>
            <Field label="Password"><input className="input" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
          </>
        ) : (
          <>
            {step.status === 'mfa_enrolment_required' && (
              <Alert kind="info">
                <p className="font-medium">Set up your authenticator app</p>
                <p className="mt-1">Add an account in Google Authenticator, Microsoft Authenticator or similar with this key:</p>
                <p className="mt-2 select-all break-all rounded bg-white px-2 py-1 font-mono text-xs">{step.secret}</p>
              </Alert>
            )}
            {step.devCode && <Alert kind="warning">Demo mode — current code: <b className="font-mono">{step.devCode}</b></Alert>}
            <Field label="6-digit code from the authenticator app">
              <input className="input font-mono tracking-widest" inputMode="numeric" maxLength={6} required value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} autoFocus />
            </Field>
          </>
        )}
        {act.error && <Alert>{act.error}</Alert>}
        <button className="btn-primary w-full" disabled={act.busy}>{act.busy ? 'Checking…' : step ? 'Verify' : 'Continue'}</button>
        {step && <button type="button" className="w-full text-center text-sm text-slate-500 hover:underline" onClick={() => { setStep(null); act.setError(null); }}>Start again</button>}
      </form>
    </div>
  );
}
