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
    if (!/^[6-9]\d{9}$/.test(form.mobile)) return setError('Enter a valid 10-digit mobile number');
    setLoading(true);
    try { await signup(form.mobile, form.password, form.name, form.email); navigate('/'); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fc', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 16px' }}>
      <div style={{ width: '100%', maxWidth: '460px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <div style={{ width: '36px', height: '36px', background: '#2563eb', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ color: 'white', fontWeight: 700, fontSize: '18px' }}>B</span></div>
            <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '24px', color: '#0f172a' }}>BrightMart</span>
          </div>
          <h2 style={{ fontSize: '22px', fontWeight: 600, color: '#0f172a', marginBottom: '4px' }}>Create your account</h2>
          <p style={{ color: '#64748b', fontSize: '14px' }}>Already registered? <Link to="/signin" style={{ color: '#2563eb', fontWeight: 500 }}>Sign in</Link></p>
        </div>
        <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '36px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          {error && <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '12px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '20px' }}>{error}</div>}
          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[{ label: 'Full Name', name: 'name', type: 'text', ph: 'Your full name' }, { label: 'Mobile Number', name: 'mobile', type: 'tel', ph: '10-digit mobile' }, { label: 'Email (optional)', name: 'email', type: 'email', ph: 'your@email.com' }, { label: 'Password', name: 'password', type: 'password', ph: 'Min 6 characters' }, { label: 'Confirm Password', name: 'confirm', type: 'password', ph: 'Repeat password' }].map(f => (
              <div key={f.name}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#374151', marginBottom: '6px' }}>{f.label}</label>
                <input className="input" type={f.type} value={form[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.value })} placeholder={f.ph} required={f.name !== 'email'} />
              </div>
            ))}
            <button className="btn-primary" type="submit" disabled={loading} style={{ width: '100%', padding: '14px', marginTop: '4px', fontSize: '15px' }}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
