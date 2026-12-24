import { useMemo, useState } from 'react';
import JobCard from '../components/JobCard.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useJobs } from '../hooks.js';

export default function Jobs() {
  const { jobs, loading, offline } = useJobs();
  const [q, setQ] = useState(''); const [type, setType] = useState(''); const [loc, setLoc] = useState(''); const [skill, setSkill] = useState('');
  const uniq = f => [...new Set(jobs.flatMap(f).map(s => s.trim()).filter(Boolean))].sort();
  const locations = useMemo(() => uniq(j => [j.location]), [jobs]);
  const skills = useMemo(() => uniq(j => (j.skills || '').split(',')), [jobs]);

  const shown = jobs.filter(j => {
    const hay = `${j.jobTitle} ${j.companyName} ${j.skills} ${j.location}`.toLowerCase();
    return hay.includes(q.toLowerCase()) && (!type || j.jobType === type) && (!loc || j.location === loc) && (!skill || (j.skills || '').includes(skill));
  });
  const clear = () => { setQ(''); setType(''); setLoc(''); setSkill(''); };

  return (<>
    {offline && <div className="banner">Server offline — showing sample jobs. Start the Spring Boot server for live data.</div>}
    <PageHeader kicker="Jobs" title="Find your next role">Browse internships and entry-level roles that match your skills.</PageHeader>
    <div className="container">
      <div className="filters">
        <input placeholder="Search title, company, skill or location…" value={q} onChange={e => setQ(e.target.value)} />
        <select value={type} onChange={e => setType(e.target.value)}><option value="">All types</option><option>Full Time</option><option>Internship</option></select>
        <select value={loc} onChange={e => setLoc(e.target.value)}><option value="">All locations</option>{locations.map(l => <option key={l}>{l}</option>)}</select>
        <select value={skill} onChange={e => setSkill(e.target.value)}><option value="">All skills</option>{skills.map(l => <option key={l}>{l}</option>)}</select>
        <button className="btn" onClick={clear}>Clear</button>
      </div>
      <p className="mono" style={{ marginBottom: 16 }}>{shown.length} roles</p>
      {loading ? <p className="muted">Loading…</p> : shown.length ? <div className="grid g3">{shown.map(j => <JobCard key={j.id} job={j} />)}</div> : <div className="empty">No jobs match your filters.</div>}
    </div>
  </>);
}
