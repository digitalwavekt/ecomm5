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
    <div style={{ minHeight: '100vh', background: 'linear-gradient(150deg, #fff5f0, #f8f0ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 16px' }}>
      <div style={{ width: '100%', maxWidth: '440px' }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ fontSize: '40px', marginBottom: '8px' }}>🌸</div>
          <h2 style={{ fontFamily: 'Lora, serif', fontSize: '28px', color: '#3d2b28', marginBottom: '6px' }}>Join Petal</h2>
          <p style={{ color: '#8b6b67', fontSize: '14px' }}>Already a member? <Link to="/signin" style={{ color: '#e87e6f', fontWeight: 700 }}>Sign in</Link></p>
        </div>
        <div style={{ background: 'white', borderRadius: '24px', border: '1.5px solid #f0ddd9', padding: '36px', boxShadow: '0 4px 24px rgba(232,126,111,0.08)' }}>
          {error && <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '12px 14px', borderRadius: '12px', fontSize: '13px', marginBottom: '20px' }}>{error}</div>}
          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[{ label: 'Your Name', name: 'name', type: 'text', ph: 'Full name' }, { label: 'Mobile Number', name: 'mobile', type: 'tel', ph: '10-digit mobile' }, { label: 'Email (optional)', name: 'email', type: 'email', ph: 'your@email.com' }, { label: 'Password', name: 'password', type: 'password', ph: 'Min 6 characters' }, { label: 'Confirm Password', name: 'confirm', type: 'password', ph: 'Repeat password' }].map(f => (
              <div key={f.name}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#8b6b67', marginBottom: '5px' }}>{f.label}</label>
                <input className="input" type={f.type} value={form[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.value })} placeholder={f.ph} required={f.name !== 'email'} />
              </div>
            ))}
            <button className="btn-primary" type="submit" disabled={loading} style={{ width: '100%', padding: '14px', fontSize: '15px', marginTop: '4px' }}>
              {loading ? 'Creating... 🌸' : 'Join Petal 💕'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
