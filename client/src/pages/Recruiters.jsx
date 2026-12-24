import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';

export default function Recruiters() {
  return (<><PageHeader kicker="For recruiters" title="Hire campus talent faster">Post a role and receive applications with resumes, skills and cover letters in one inbox.</PageHeader>
    <div className="container">
      <div className="grid g3">
        {[['⚡', 'Post in minutes', 'Title, skills, location — your role is live right away.'], ['🎯', 'Skill-matched candidates', 'Applicants list their skills so you can shortlist quickly.'], ['📊', 'Track status', 'Move candidates through Applied, Under Review, Shortlisted and Selected.']]
          .map(([i, t, d]) => <div className="card" key={t}><div className="ico">{i}</div><h3>{t}</h3><p>{d}</p></div>)}
      </div>
      <div style={{ textAlign: 'center', marginTop: 48 }}><Link to="/add-job" className="btn btn-p btn-lg">Post a job →</Link></div>
    </div></>);
}
