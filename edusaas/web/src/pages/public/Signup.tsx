import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, date, session } from '../../api';
import { Alert, Field, LoadState, useAction, useLoad } from '../../ui';

type Options = { countries: { country: string; name: string; currency: string }[]; orgTypes: { id: string; groups: string[] }[] };
type SignupResult = { tenantId: string; subdomain: string; plan: string; trialEndsAt: string; region: string };

const ORG_LABEL: Record<string, string> = { school: 'School', college: 'College', coaching: 'Coaching centre', tuition: 'Tuition centre', individual: 'Individual teacher' };
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);

export default function Signup() {
  const nav = useNavigate();
  const opts = useLoad(() => api.get<Options>('/v1/signup/options'));
  const [f, setF] = useState({ orgName: '', orgType: 'school', country: 'IN', subdomain: '', name: '', email: '', phone: '+91', password: '' });
  const [subTouched, setSubTouched] = useState(false);
  const [otp, setOtp] = useState<{ challengeId: string; devCode?: string } | null>(null);
  const [code, setCode] = useState('');
  const [done, setDone] = useState<SignupResult | null>(null);
  const act = useAction();

  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => {
    const v = e.target.value;
    setF((p) => ({ ...p, [k]: v, ...(k === 'orgName' && !subTouched ? { subdomain: slug(v) } : {}), ...(k === 'country' ? { phone: v === 'IN' ? '+91' : '+1' } : {}) }));
  };

  const sendCode = (e: FormEvent) => {
    e.preventDefault();
    act.run(async () => setOtp(await api.post('/v1/signup/otp', { phone: f.phone })));
  };

  const finish = (e: FormEvent) => {
    e.preventDefault();
    act.run(async () => {
      const r = await api.post<SignupResult>('/v1/signup', {
        orgName: f.orgName, orgType: f.orgType, country: f.country, subdomain: f.subdomain,
        owner: { name: f.name, email: f.email || undefined, phone: f.phone, password: f.password },
        otp: { challengeId: otp!.challengeId, code },
      });
      const login = await api.post<{ token: string }>('/v1/auth/login', { login: f.phone, password: f.password });
      session.setTenant(login.token);
      setDone(r);
    });
  };

  if (done) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="card text-center">
          <h1 className="text-xl font-semibold">Your organisation is ready</h1>
          <p className="mt-2 text-sm text-slate-600">{f.orgName} is on a free trial of the <b>{done.plan}</b> plan until <b>{date(done.trialEndsAt)}</b>.</p>
          <button className="btn-primary mt-6" onClick={() => nav(`/t/${done.subdomain}`)}>Open {f.orgName}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Start your free trial</h1>
      <p className="mt-1 text-sm text-slate-500">No card needed. Already have an account? <Link className="text-brand-600 hover:underline" to="/login">Log in</Link> — use the same phone and password to add another organisation.</p>
      <LoadState loading={opts.loading} error={opts.error}>
        {!otp ? (
          <form onSubmit={sendCode} className="card mt-6 space-y-4">
            <Field label="Organisation name"><input className="input" required value={f.orgName} onChange={set('orgName')} /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Type">
                <select className="input" value={f.orgType} onChange={set('orgType')}>
                  {opts.data?.orgTypes.map((o) => <option key={o.id} value={o.id}>{ORG_LABEL[o.id] ?? o.id}</option>)}
                </select>
              </Field>
              <Field label="Country" hint="Your data is stored in this country's region.">
                <select className="input" value={f.country} onChange={set('country')}>
                  {opts.data?.countries.map((c) => <option key={c.country} value={c.country}>{c.name} ({c.currency})</option>)}
                </select>
              </Field>
            </div>
            <Field label="Web address" hint={`${f.subdomain || 'your-name'}.edusaas.app — 3 to 40 letters, digits or hyphens`}>
              <input className="input" required pattern="[a-z0-9][a-z0-9-]{1,38}[a-z0-9]" value={f.subdomain} onChange={(e) => { setSubTouched(true); set('subdomain')(e); }} />
            </Field>
            <hr className="border-slate-100" />
            <Field label="Your name"><input className="input" required value={f.name} onChange={set('name')} /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Mobile number" hint="We send a code to verify it."><input className="input" required type="tel" value={f.phone} onChange={set('phone')} /></Field>
              <Field label="Email (optional)"><input className="input" type="email" value={f.email} onChange={set('email')} /></Field>
            </div>
            <Field label="Password" hint="At least 10 characters."><input className="input" required type="password" minLength={10} value={f.password} onChange={set('password')} /></Field>
            {act.error && <Alert>{act.error}</Alert>}
            <button className="btn-primary w-full" disabled={act.busy}>{act.busy ? 'Sending…' : 'Send verification code'}</button>
          </form>
        ) : (
          <form onSubmit={finish} className="card mt-6 space-y-4">
            <p className="text-sm text-slate-600">Enter the 6-digit code sent to <b>{f.phone}</b>.</p>
            {otp.devCode && <Alert kind="info">Demo mode — your code is <b className="font-mono">{otp.devCode}</b></Alert>}
            <Field label="Verification code"><input className="input font-mono tracking-widest" required inputMode="numeric" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} autoFocus /></Field>
            {act.error && <Alert>{act.error}</Alert>}
            <div className="flex gap-2">
              <button type="button" className="btn-secondary" onClick={() => { setOtp(null); setCode(''); act.setError(null); }}>Back</button>
              <button className="btn-primary flex-1" disabled={act.busy || code.length !== 6}>{act.busy ? 'Setting up…' : 'Create organisation'}</button>
            </div>
          </form>
        )}
      </LoadState>
    </div>
  );
}
