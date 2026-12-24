import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { api } from '../api.js';

const EMPTY = { companyName: '', jobTitle: '', location: '', jobType: 'Full Time', experience: '', skills: '', description: '' };

export default function AddJob() {
  const [f, setF] = useState(EMPTY); const [err, setErr] = useState(''); const nav = useNavigate();
  const set = k => e => setF({ ...f, [k]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setErr('');
    try { const j = await api('/jobs', { method: 'POST', body: f }); nav(`/jobs/${j.id}`); }
    catch (x) { setErr(x instanceof TypeError ? 'Server offline — start Spring Boot to post jobs.' : x.message); }
  }
  return (<><PageHeader kicker="Recruiters" title="Post a job">New roles appear on the jobs page immediately.</PageHeader>
    <div className="container" style={{ maxWidth: 760 }}><form className="card" onSubmit={submit}>
      <div className="fgrid">
        <div className="field"><label>Company</label><input required value={f.companyName} onChange={set('companyName')} /></div>
        <div className="field"><label>Job title</label><input required value={f.jobTitle} onChange={set('jobTitle')} /></div>
        <div className="field"><label>Location</label><input required value={f.location} onChange={set('location')} /></div>
        <div className="field"><label>Type</label><select value={f.jobType} onChange={set('jobType')}><option>Full Time</option><option>Internship</option></select></div>
        <div className="field"><label>Experience</label><input required placeholder="0-1 years" value={f.experience} onChange={set('experience')} /></div>
        <div className="field"><label>Skills (comma separated)</label><input required value={f.skills} onChange={set('skills')} /></div>
        <div className="field full"><label>Description</label><textarea rows="5" required value={f.description} onChange={set('description')} /></div>
      </div>
      {err && <p className="err">{err}</p>}<button className="btn btn-p">Post job</button>
    </form></div></>);
}
