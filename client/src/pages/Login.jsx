import { useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../auth.jsx';

export default function Login() {
  const [params] = useSearchParams(); const nav = useNavigate(); const loc = useLocation();
  const { login, register } = useAuth();
  const [mode, setMode] = useState(params.get('mode') === 'register' ? 'register' : 'login');
  const [f, setF] = useState({ name: '', email: 'anushka@example.com', password: 'anushka123', college: '' });
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const set = k => e => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr('');
    try { mode === 'login' ? await login(f.email, f.password) : await register(f); nav(loc.state?.from || '/dashboard'); }
    catch (x) { setErr(x instanceof TypeError ? 'Cannot reach the server. Start it, or use the demo login.' : x.message); }
    finally { setBusy(false); }
  }
  return (<div className="auth"><div className="card">
    <span className="mono">Student portal</span>
    <h1 style={{ fontSize: 30, margin: '6px 0' }}>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
    <div className="tabs"><button className={mode === 'login' ? 'on' : ''} onClick={() => setMode('login')}>Log in</button><button className={mode === 'register' ? 'on' : ''} onClick={() => setMode('register')}>Sign up</button></div>
    <form onSubmit={submit}>
      {mode === 'register' && <><div className="field"><label>Full name</label><input required value={f.name} onChange={set('name')} /></div>
        <div className="field"><label>College</label><input required value={f.college} onChange={set('college')} /></div></>}
      <div className="field"><label>Email</label><input type="email" required value={f.email} onChange={set('email')} /></div>
      <div className="field"><label>Password</label><input type="password" minLength="6" required value={f.password} onChange={set('password')} /></div>
      {err && <p className="err">{err}</p>}
      <button className="btn btn-p btn-block" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Create account'}</button>
    </form>
    <p className="muted" style={{ fontSize: 13, marginTop: 14 }}>Demo: anushka@example.com / anushka123</p>
    <Link to="/" className="muted" style={{ fontSize: 13 }}>← Back home</Link>
  </div></div>);
}
