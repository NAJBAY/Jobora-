import PageHeader from '../components/PageHeader.jsx';

const POSTS = [
  ['Resume', 'The 6-line resume that gets shortlisted', 'What recruiters scan in the first ten seconds, and how to lead with it.', '5 min'],
  ['DSA', 'How to study DSA in 8 weeks', 'A week-by-week plan that favours patterns over memorising answers.', '8 min'],
  ['Interviews', 'Answering “Tell me about yourself”', 'A three-part structure that works for HR and technical rounds.', '4 min'],
  ['Career', 'Internship or full-time offer?', 'How to compare offers beyond the headline number.', '6 min'],
  ['Backend', 'Spring Boot project ideas that impress', 'Projects with real data models, auth and tests.', '7 min'],
  ['Salesforce', 'Getting started with Apex and LWC', 'The shortest path from zero to a deployable component.', '6 min']
];
export default function Blog() {
  return (<><PageHeader kicker="Blog" title="Notes from the placement trail" />
    <div className="container"><div className="grid g3">{POSTS.map(([c, t, d, r]) => (
      <article className="card hover" key={t}><span className="tag on">{c}</span><h3 style={{ marginTop: 10 }}>{t}</h3><p>{d}</p><span className="mono" style={{ display: 'block', marginTop: 14 }}>{r} read</span></article>))}</div></div></>);
}
