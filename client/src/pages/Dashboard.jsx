import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import JobCard from '../components/JobCard.jsx';
import { api } from '../api.js';
import { useAuth } from '../auth.jsx';
import { useJobs } from '../hooks.js';

export const Badge = ({ s }) => <span className={'badge b-' + s.split(' ')[0]}>{s}</span>;

export default function Dashboard() {
  const { user } = useAuth(); const { jobs } = useJobs(); const [apps, setApps] = useState([]);
  useEffect(() => { api(`/applications?studentId=${user.id}`).then(setApps).catch(() => setApps([])); }, [user.id]);
  const n = s => apps.filter(a => a.status === s).length;
  const stats = [['Open jobs', jobs.length], ['Applications', apps.length], ['Under review', n('Under Review')], ['Shortlisted', n('Shortlisted')], ['Selected', n('Selected')]];

  return (<div className="container" style={{ padding: '48px 24px' }}>
    <span className="mono">Dashboard</span><h1 style={{ fontSize: 44, letterSpacing: '-.03em' }}>Welcome back, {user.name?.split(' ')[0]}</h1>
    <div className="grid g4" style={{ margin: '32px 0' }}>{stats.map(([l, v]) => <div className="card stat" key={l}><b className="accent">{v}</b><span className="mono">{l}</span></div>)}</div>
    <div className="row between" style={{ marginBottom: 14 }}><h2>Recent applications</h2><Link to="/applications" className="btn btn-sm">View all</Link></div>
    {apps.length ? <div className="tw"><table><thead><tr><th>Company</th><th>Role</th><th>Applied</th><th>Status</th></tr></thead>
      <tbody>{apps.slice(0, 5).map(a => <tr key={a.id}><td>{a.job?.companyName}</td><td>{a.job?.jobTitle}</td><td>{a.appliedDate}</td><td><Badge s={a.status} /></td></tr>)}</tbody></table></div>
      : <div className="empty">No applications yet. <Link to="/jobs" className="accent">Browse jobs →</Link></div>}
    <h2 style={{ margin: '48px 0 14px' }}>Recommended for you</h2>
    <div className="grid g3">{jobs.slice(0, 3).map(j => <JobCard key={j.id} job={j} />)}</div>
  </div>);
}
