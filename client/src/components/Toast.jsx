import { useEffect } from 'react';
export default function Toast({ msg, onDone }) {
  useEffect(() => { if (!msg) return; const t = setTimeout(onDone, 2600); return () => clearTimeout(t); }, [msg]);
  return msg ? <div className="toast">{msg}</div> : null;
}
