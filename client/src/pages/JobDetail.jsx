import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ApplyModal from '../components/ApplyModal.jsx';
import Toast from '../components/Toast.jsx';
import { useAuth } from '../auth.jsx';
import { useJobs } from '../hooks.js';

export default function JobDetail() {
  const { id } = useParams(); const { jobs, loading } = useJobs();
  const { user } = useAuth(); const nav = useNavigate();
  const [apply, setApply] = useState(false); const [toast, setToast] = useState('');
  const job = jobs.find(j => String(j.id) === id);
  if (loading) return <div className="container ph"><p className="muted">Loading…</p></div>;
  if (!job) return <div className="container ph"><h1>Job not found</h1><Link to="/jobs" className="btn" style={{ marginTop: 20 }}>← Back to jobs</Link></div>;

  return (<div className="container" style={{ padding: '48px 24px' }}>
    <Link to="/jobs" className="muted">← All jobs</Link>
    <div className="row between wrap" style={{ margin: '24px 0 32px', alignItems: 'flex-start' }}>
      <div><span className="mono">{job.companyName}</span><h1 style={{ fontSize: 48, letterSpacing: '-.03em' }}>{job.jobTitle}</h1>
        <p className="muted">{job.location} · {job.jobType} · {job.experience} exp · Posted {job.postedDate}</p></div>
      <button className="btn btn-p btn-lg" onClick={() => user ? setApply(true) : nav('/login', { state: { from: `/jobs/${job.id}` } })}>Apply now →</button>
    </div>
    <div className="grid g2">
      <div className="card"><h3>About the role</h3><p>{job.description}</p></div>
      <div className="card"><h3>Skills required</h3>{(job.skills || '').split(',').map(s => <span className="tag on" key={s}>{s.trim()}</span>)}</div>
    </div>
    {apply && <ApplyModal job={job} onClose={() => setApply(false)} onDone={() => { setApply(false); setToast('Application submitted!'); }} />}
    <Toast msg={toast} onDone={() => setToast('')} />
  </div>);
}
