import { Link } from 'react-router-dom';

export default function JobCard({ job }) {
  return (
    <Link to={`/jobs/${job.id}`} className="card" style={{ display: 'block' }}>
      <div className="row between">
        <span className="av" style={{ width: 40, height: 40, fontSize: 16 }}>{job.companyName[0]}</span>
        <span className={'tag' + (job.jobType === 'Internship' ? ' on' : '')}>{job.jobType}</span>
      </div>
      <h3 style={{ marginTop: 16 }}>{job.jobTitle}</h3>
      <p>{job.companyName} · {job.location}</p>
      <div style={{ margin: '14px 0 4px' }}>{(job.skills || '').split(',').slice(0, 4).map(s => <span className="tag" key={s}>{s.trim()}</span>)}</div>
      <span className="mono">{job.experience} exp</span>
    </Link>
  );
}
