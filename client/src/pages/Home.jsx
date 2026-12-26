import { Link } from 'react-router-dom';
import JobCard from '../components/JobCard.jsx';
import { useJobs } from '../hooks.js';

const WINS = [['Harsh', 'DevOps', 'Coforge'], ['Sakshi', 'SDE Intern', 'TCS'], ['Vikram', 'Frontend', 'Chaayos'], ['Ananya', 'Product', 'Zensar'], ['Nikhil', 'SDE Intern', 'Mindtree'], ['Ritika', 'Support', 'Infosys'], ['Aman', 'Java Dev', 'Orbit Systems']];
const FEATURES = [
  ['📄', 'Resume scoring', 'Upload your resume and get an ATS score with fixes tied to the roles you want.'],
  ['🧠', 'DSA practice', 'Curated problem sets by company and topic, tracked on your dashboard.'],
  ['🎤', 'Mock interviews', 'Practise HR and technical rounds, then review structured feedback.'],
  ['📨', 'Direct applications', 'Apply in one click; your application goes straight to the recruiter.']
];

export default function Home() {
  const { jobs } = useJobs();
  return (<>
    <section className="hero"><div className="container">
      <h1>Don't worry. <span className="accent"> Your next job starts here.</span><span className="bar" /></h1>
      <p className="lead">Jobora scores your resume, sharpens your DSA, runs mock interviews, and sends your application straight to recruiters hiring.</p>
      <div className="cta">
        <Link to="/login?mode=register" className="btn btn-p btn-lg">Start free →</Link>
        <Link to="/jobs" className="btn btn-lg">Browse jobs</Link>
      </div>
      <p className="mono proof">★ 4.8 from 12k+ students · free forever</p>
      <div className="stats">
        <div><b>54,230<i>+</i></b><span className="mono">Resumes scored</span></div>
        <div><b>{Math.max(jobs.length, 1247)}<i>+</i></b><span className="mono">Curated roles</span></div>
        <div><b>8,900<i>+</i></b><span className="mono">Offers landed</span></div>
      </div>
    </div></section>

    <section className="ticker"><p className="mono">Live · recent wins</p>
      <div className="track">{[...WINS, ...WINS].map(([n, r, c], i) => (
        <div className="win" key={i}><span className="av">{n[0]}</span><b>{n}</b><span className="mono">{r}</span>→<b>{c}</b></div>))}</div>
    </section>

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
