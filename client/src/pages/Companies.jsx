import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { useJobs } from '../hooks.js';

export default function Companies() {
  const { jobs } = useJobs();
  const list = useMemo(() => {
    const m = {};
    jobs.forEach(j => { (m[j.companyName] ||= { name: j.companyName, location: j.location, roles: [] }).roles.push(j); });
    return Object.values(m);
  }, [jobs]);
  return (<><PageHeader kicker="Companies" title="Teams that are hiring">Every company below has live openings right now.</PageHeader>
    <div className="container"><div className="grid g3">{list.map(c => (
      <Link to="/jobs" key={c.name} className="card">
        <div className="row"><span className="av" style={{ width: 44, height: 44, fontSize: 18 }}>{c.name[0]}</span><div><h3 style={{ margin: 0 }}>{c.name}</h3><span className="mono">{c.location}</span></div></div>
        <p style={{ marginTop: 16 }}>{c.roles.length} open role{c.roles.length > 1 ? 's' : ''}: {c.roles.map(r => r.jobTitle).join(', ')}</p></Link>))}</div></div></>);
}
