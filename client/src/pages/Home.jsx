import { Link } from 'react-router-dom';
import JobCard from '../components/JobCard.jsx';
import { useJobs } from '../hooks.js';

const FEATURES = [
  ['🔎', 'Job search', 'Filter openings by type, location and skills.'],
  ['📨', 'Online applications', 'Send your resume link and cover letter to the recruiter.'],
  ['📊', 'Status tracking', 'Follow each application from Applied to Selected.'],
  ['🏢', 'For recruiters', 'Post jobs and review the applicants.']
];

export default function Home() {
  const { jobs } = useJobs();
  return (<>
    <section className="hero"><div className="container">
      <h1>Don't worry. <span className="accent"> Your next job starts here.</span><span className="bar" /></h1>
      <p className="lead">Jobora helps students find internships and jobs, apply online, and track their applications.</p>
      <div className="cta">
        <Link to="/login?mode=register" className="btn btn-p btn-lg">Start free →</Link>
        <Link to="/jobs" className="btn btn-lg">Browse jobs</Link>
      </div>
    </div></section>

    <section className="section"><div className="container">
      <div className="sec-h"><span className="mono">Everything in one place</span><h2>Prepare. Apply. Get hired.</h2></div>
      <div className="grid g4">{FEATURES.map(([i, t, d]) => <div className="card hover" key={t}><div className="ico">{i}</div><h3>{t}</h3><p>{d}</p></div>)}</div>
    </div></section>

    <section className="section alt"><div className="container">
      <div className="row between wrap sec-h"><div><span className="mono">Fresh this week</span><h2>Latest openings</h2></div><Link to="/jobs" className="btn">View all jobs →</Link></div>
      <div className="grid g3">{jobs.slice(0, 6).map(j => <JobCard key={j.id} job={j} />)}</div>
    </div></section>

    <section className="section"><div className="container" style={{ textAlign: 'center' }}>
      <h2 style={{ fontSize: 44, letterSpacing: '-.03em' }}>Ready to get started?</h2>
      <p className="muted" style={{ margin: '14px 0 28px' }}>Create your free account in under a minute.</p>
      <Link to="/login?mode=register" className="btn btn-p btn-lg">Start free →</Link>
    </div></section>
  </>);
}
