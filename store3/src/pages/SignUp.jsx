import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';

export default function SignUp() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', mobile: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setError('');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    if (!/^[6-9]\d{9}$/.test(form.mobile)) return setError('Invalid mobile number');
    setLoading(true);
    try { await signup(form.mobile, form.password, form.name, form.email); navigate('/'); }
    catch (err) { setError(err.message); } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0d0d0d', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 16px' }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '64px', color: '#e8ff00', lineHeight: 1, marginBottom: '4px' }}>VOLT</div>
        <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: '#444', marginBottom: '32px' }}>// CREATE ACCOUNT</div>
        {error && <div style={{ background: '#1a0000', border: '2px solid #ff2b2b', color: '#ff2b2b', padding: '10px 14px', fontFamily: 'Space Mono, monospace', fontSize: '12px', marginBottom: '20px' }}>{error}</div>}
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {[{ label: 'FULL NAME', name: 'name', type: 'text', ph: 'Your name' }, { label: 'MOBILE', name: 'mobile', type: 'tel', ph: '10-digit number' }, { label: 'EMAIL (OPTIONAL)', name: 'email', type: 'email', ph: 'email@example.com' }, { label: 'PASSWORD', name: 'password', type: 'password', ph: 'min 6 chars' }, { label: 'CONFIRM PASSWORD', name: 'confirm', type: 'password', ph: 'repeat password' }].map(f => (
            <div key={f.name}>
              <label style={{ display: 'block', fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#666', marginBottom: '5px' }}>// {f.label}</label>
              <input className="input" type={f.type} value={form[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.value })} placeholder={f.ph} required={f.name !== 'email'} />
            </div>
          ))}
          <button className="btn-primary" type="submit" disabled={loading} style={{ width: '100%', padding: '14px', fontSize: '14px', marginTop: '4px' }}>
            {loading ? 'CREATING...' : 'CREATE ACCOUNT →'}
          </button>
        </form>
        <div style={{ marginTop: '20px', fontFamily: 'Space Mono, monospace', fontSize: '12px', color: '#444' }}>
          Have account? <Link to="/signin" style={{ color: '#e8ff00' }}>SIGN IN</Link>
        </div>
      </div>
    </div>
  );
}
