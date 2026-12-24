import { useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../auth.jsx';

export default function ApplyModal({ job, onClose, onDone }) {
  const { user } = useAuth();
  const [f, setF] = useState({ applicantName: user.name || '', applicantEmail: user.email || '', applicantPhone: user.phone || '', applicantSkills: user.skills || '', resumeLink: '', coverLetter: '' });
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const set = k => e => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr('');
    try { await api('/applications', { method: 'POST', body: { ...f, jobId: job.id, studentId: user.id } }); onDone(); }
    catch (x) { setErr(x instanceof TypeError ? 'Server is offline — start the Spring Boot server to apply.' : x.message); }
    finally { setBusy(false); }
  }
  return (
    <div className="modal-bg" onClick={onClose}><form className="modal" onClick={e => e.stopPropagation()} onSubmit={submit}>
      <div className="row between"><h2>Apply · {job.jobTitle}</h2><button type="button" className="icon-btn" onClick={onClose}>✕</button></div>
      <p className="muted" style={{ marginBottom: 20 }}>{job.companyName}</p>
      <div className="fgrid">
        <div className="field"><label>Name</label><input required value={f.applicantName} onChange={set('applicantName')} /></div>
        <div className="field"><label>Email</label><input type="email" required value={f.applicantEmail} onChange={set('applicantEmail')} /></div>
        <div className="field"><label>Phone</label><input required value={f.applicantPhone} onChange={set('applicantPhone')} /></div>
        <div className="field"><label>Skills</label><input required value={f.applicantSkills} onChange={set('applicantSkills')} /></div>
        <div className="field full"><label>Resume link</label><input type="url" required placeholder="https://" value={f.resumeLink} onChange={set('resumeLink')} /></div>
        <div className="field full"><label>Cover letter</label><textarea rows="4" required value={f.coverLetter} onChange={set('coverLetter')} /></div>
      </div>
      {err && <p className="err">{err}</p>}
      <button className="btn btn-p btn-block" disabled={busy}>{busy ? 'Submitting…' : 'Submit application'}</button>
    </form></div>
  );
}
