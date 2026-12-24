export default function PageHeader({ kicker, title, children }) {
  return <div className="ph"><div className="container">{kicker && <span className="mono">{kicker}</span>}<h1>{title}</h1>{children && <p>{children}</p>}</div></div>;
}
