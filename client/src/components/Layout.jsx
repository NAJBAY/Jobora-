import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../auth.jsx';

const LINKS = [['/', 'Home'], ['/jobs', 'Jobs'], ['/learn', 'Learn'], ['/companies', 'Companies'], ['/recruiters', 'Recruiters'], ['/blog', 'Blog'], ['/about', 'About']];

export default function Layout() {
  const { user, theme, toggleTheme } = useAuth();
  const [open, setOpen] = useState(false);
  useLocation();
  return (
    <>
      <header className="nav"><div className="container nav-in">
        <Link to="/" className="brand"><span className="logo">J</span>Jobora</Link>
        <nav className={'links' + (open ? ' open' : '')} onClick={() => setOpen(false)}>
          {LINKS.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>{label}</NavLink>)}
        </nav>
        <div className="nav-r">
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">{theme === 'dark' ? '☾' : '☀'}</button>
          {user ? <Link to="/dashboard" className="btn btn-p">Dashboard</Link> : <>
            <Link to="/login" className="btn hide-m" style={{ border: 0 }}>Sign In</Link>
            <Link to="/login?mode=register" className="btn btn-p">Start free</Link></>}
          <button className="icon-btn burger" onClick={() => setOpen(o => !o)} aria-label="Menu">☰</button>
        </div>
      </div></header>
      <main><Outlet /></main>
      <footer className="footer"><div className="container">
        <div className="fcols">
          <div><Link to="/" className="brand"><span className="logo">J</span>Jobora</Link>
            <p className="muted" style={{ marginTop: 12, maxWidth: 280, fontSize: 14 }}>Find opportunities, connect with employers, develop your skills, and take the next step toward your dream career.</p></div>
          <div><h4>Product</h4><Link to="/jobs">Jobs</Link><Link to="/learn">Learn</Link><Link to="/dashboard">Dashboard</Link></div>
          <div><h4>Company</h4><Link to="/about">About</Link><Link to="/blog">Blog</Link><Link to="/companies">Companies</Link></div>
          <div><h4>Hiring</h4><Link to="/recruiters">For recruiters</Link><Link to="/add-job">Post a job</Link></div>
        </div>
        <p className="mono" style={{ marginTop: 40 }}>© {new Date().getFullYear()} Jobora</p>
      </div></footer>
    </>
  );
}
