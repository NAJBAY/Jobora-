import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { Badge } from './Dashboard.jsx';
import { api } from '../api.js';
import { useAuth } from '../auth.jsx';

const STATUSES = ['All', 'Applied', 'Under Review', 'Shortlisted', 'Rejected', 'Selected'];

export default function Applications() {
  const { user } = useAuth(); const [apps, setApps] = useState([]); const [tab, setTab] = useState('All');
  const load = () => api(`/applications?studentId=${user.id}`).then(setApps).catch(() => setApps([]));
  useEffect(() => { load(); }, []);
  async function withdraw(id) {
    if (!confirm('Withdraw this application?')) return;
    await api(`/applications/${id}`, { method: 'DELETE' }); load();
  }
  const recruiter = user.role === 'RECRUITER';
  async function setStatus(id, status) {
    await api(`/applications/${id}/status`, { method: 'PATCH', body: { status } }); load();
  }
  const shown = tab === 'All' ? apps : apps.filter(a => a.status === tab);
  return (<><PageHeader kicker="Applications" title={recruiter ? 'Applications for your jobs' : "Track everything you've applied to"} />
    <div className="container">
      <div className="row wrap" style={{ marginBottom: 20 }}>{STATUSES.map(s => <button key={s} className={'btn btn-sm' + (tab === s ? ' btn-p' : '')} onClick={() => setTab(s)}>{s}</button>)}</div>
      {shown.length ? <div className="tw"><table><thead><tr>{recruiter && <th>Applicant</th>}<th>Company</th><th>Role</th><th>Applied</th><th>Status</th><th /></tr></thead>
        <tbody>{shown.map(a => <tr key={a.id}>{recruiter && <td>{a.applicantName}<br />{a.applicantEmail}<br /><a href={/^https?:/i.test(a.resumeLink) ? a.resumeLink : undefined} target="_blank" rel="noreferrer">Resume</a></td>}<td>{a.job?.companyName}</td><td>{a.job?.jobTitle}</td><td>{a.appliedDate}</td><td><Badge s={a.status} /></td>
          <td>{recruiter
            ? <select value={a.status} onChange={e => setStatus(a.id, e.target.value)}>{STATUSES.slice(1).map(s => <option key={s}>{s}</option>)}</select>
            : <button className="btn btn-sm" onClick={() => withdraw(a.id)}>Withdraw</button>}</td></tr>)}</tbody></table></div>
        : <div className="empty">Nothing here yet. <Link to="/jobs" className="accent">Find a job →</Link></div>}
    </div></>);
}
