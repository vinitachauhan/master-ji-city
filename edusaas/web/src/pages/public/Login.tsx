import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, session } from '../../api';
import { Alert, Field, useAction } from '../../ui';

export default function Login() {
  const nav = useNavigate();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const act = useAction();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    act.run(async () => {
      const r = await api.post<{ token: string }>('/v1/auth/login', { login, password });
      session.setTenant(r.token);
      nav('/orgs');
    });
  };
  return (
    <div className="mx-auto max-w-sm px-4 py-16">
      <h1 className="mb-6 text-center text-2xl font-semibold">Log in</h1>
      <form onSubmit={submit} className="card space-y-4">
        <Field label="Email or mobile number"><input className="input" required value={login} onChange={(e) => setLogin(e.target.value)} autoFocus /></Field>
        <Field label="Password"><input className="input" required type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
        {act.error && <Alert>{act.error}</Alert>}
        <button className="btn-primary w-full" disabled={act.busy}>{act.busy ? 'Logging in…' : 'Log in'}</button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-500">New here? <Link to="/signup" className="text-brand-600 hover:underline">Start a free trial</Link></p>
    </div>
  );
}
