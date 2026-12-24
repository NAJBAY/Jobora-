import PageHeader from '../components/PageHeader.jsx';

export default function About() {
  return (<><PageHeader kicker="About" title="Built by students, for students">PlacementHub started as a college project to make campus placements less chaotic.</PageHeader>
    <div className="container"><div className="grid g2">
      <div className="card"><h3>Our mission</h3><p>Give every student a clear path from preparation to offer letter, with transparent application tracking along the way.</p></div>
      <div className="card"><h3>Tech stack</h3><p>React + Vite on the client, Spring Boot + JPA + MySQL on the server, connected over a REST API.</p></div>
    </div></div></>);
}
