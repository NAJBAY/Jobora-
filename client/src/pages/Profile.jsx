import { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import Toast from '../components/Toast.jsx';
import { useAuth } from '../auth.jsx';

const FIELDS = [['name', 'Full name'], ['phone', 'Phone'], ['college', 'College'], ['degree', 'Degree'], ['graduationYear', 'Graduation year'], ['skills', 'Skills (comma separated)']];

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const [f, setF] = useState(user); const [toast, setToast] = useState('');
  return (<><PageHeader kicker="Profile" title="Your details">This is what recruiters see when you apply.</PageHeader>
    <div className="container" style={{ maxWidth: 720 }}>
      <form className="card" onSubmit={async e => { e.preventDefault(); await updateProfile(f); setToast('Profile saved'); }}>
        <div className="field"><label>Email</label><input value={user.email} disabled /></div>
        <div className="fgrid">{FIELDS.map(([k, l]) => <div className={'field' + (k === 'skills' ? ' full' : '')} key={k}><label>{l}</label><input value={f[k] || ''} onChange={e => setF({ ...f, [k]: e.target.value })} /></div>)}</div>
        <div className="row"><button className="btn btn-p">Save profile</button><button type="button" className="btn" onClick={logout}>Log out</button></div>
      </form><Toast msg={toast} onDone={() => setToast('')} />
    </div></>);
}
