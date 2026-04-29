import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';

export default function SignIn() {
  const { signin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ mobile: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try { await signin(form.mobile, form.password); navigate('/'); }
    catch (err) { setError(err.message); } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(150deg, #fff5f0, #f8f0ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 16px' }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '40px', marginBottom: '8px' }}>🌸</div>
          <h2 style={{ fontFamily: 'Lora, serif', fontSize: '28px', color: '#3d2b28', marginBottom: '6px' }}>Welcome back!</h2>
          <p style={{ color: '#8b6b67', fontSize: '14px' }}>New here? <Link to="/signup" style={{ color: '#e87e6f', fontWeight: 700 }}>Join Petal</Link></p>
        </div>
        <div style={{ background: 'white', borderRadius: '24px', border: '1.5px solid #f0ddd9', padding: '36px', boxShadow: '0 4px 24px rgba(232,126,111,0.08)' }}>
          {error && <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '12px 14px', borderRadius: '12px', fontSize: '13px', marginBottom: '20px' }}>{error}</div>}
          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#8b6b67', marginBottom: '6px' }}>Mobile Number</label>
              <input className="input" type="tel" value={form.mobile} onChange={e => setForm({ ...form, mobile: e.target.value })} placeholder="Your 10-digit mobile" required />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#8b6b67', marginBottom: '6px' }}>Password</label>
              <input className="input" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Your password" required />
            </div>
            <button className="btn-primary" type="submit" disabled={loading} style={{ width: '100%', padding: '14px', fontSize: '15px', marginTop: '4px' }}>
              {loading ? 'Signing in... 🌸' : 'Sign In 💕'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
