import { Link } from 'react-router-dom';
import { session } from '../../api';

export default function Home() {
  const loggedIn = !!session.tenantToken();
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-3xl font-bold text-slate-900">EduSaaS</h1>
      <p className="mt-3 text-slate-600">One platform for schools, colleges, coaching centres, tuition centres and individual teachers.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/signup" className="btn-primary">Start a free trial</Link>
        <Link to={loggedIn ? '/orgs' : '/login'} className="btn-secondary">{loggedIn ? 'My organisations' : 'Log in'}</Link>
      </div>
      <p className="mt-10 text-xs text-slate-400"><Link to="/console" className="hover:underline">Staff console</Link></p>
    </div>
  );
}
