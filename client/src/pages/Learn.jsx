import PageHeader from '../components/PageHeader.jsx';

const TRACKS = [
  ['🧠', 'DSA Sheet', '150 curated problems: arrays, trees, graphs, DP.', 62],
  ['☕', 'Core Java', 'OOP, collections, streams, multithreading.', 40],
  ['🍃', 'Spring Boot', 'REST APIs, JPA, validation, security basics.', 25],
  ['🗄️', 'SQL & DBMS', 'Joins, indexing, normalization, transactions.', 55],
  ['⚛️', 'Frontend (React)', 'Hooks, state, routing, performance.', 18],
  ['🎤', 'HR Interviews', 'Behavioural questions with sample answers.', 80],
  ['📄', 'Resume Lab', 'ATS-friendly templates and review checklist.', 90],
  ['☁️', 'Salesforce', 'Apex, LWC, SOQL, admin fundamentals.', 12]
];
export default function Learn() {
  return (<><PageHeader kicker="Learn" title="Prepare like it's the real thing">Structured tracks that mirror what recruiters actually ask.</PageHeader>
    <div className="container"><div className="grid g3">{TRACKS.map(([i, t, d, p]) => (
      <div className="card hover" key={t}><div className="ico">{i}</div><h3>{t}</h3><p>{d}</p>
        <div className="prog" style={{ margin: '18px 0 6px' }}><i style={{ width: p + '%' }} /></div><span className="mono">{p}% sample progress</span></div>))}</div></div></>);
}
