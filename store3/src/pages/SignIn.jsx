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
    <div style={{ minHeight: '100vh', background: '#0d0d0d', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 16px' }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '64px', color: '#e8ff00', lineHeight: 1, marginBottom: '4px' }}>VOLT</div>
        <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: '#444', marginBottom: '32px' }}>// SIGN IN TO YOUR ACCOUNT</div>
        {error && <div style={{ background: '#1a0000', border: '2px solid #ff2b2b', color: '#ff2b2b', padding: '10px 14px', fontFamily: 'Space Mono, monospace', fontSize: '12px', marginBottom: '20px' }}>{error}</div>}
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#666', marginBottom: '6px' }}>// MOBILE NUMBER</label>
            <input className="input" type="tel" value={form.mobile} onChange={e => setForm({ ...form, mobile: e.target.value })} placeholder="10-digit mobile" required />
          </div>
          <div>
            <label style={{ display: 'block', fontFamily: 'Space Mono, monospace', fontSize: '10px', color: '#666', marginBottom: '6px' }}>// PASSWORD</label>
            <input className="input" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="••••••••" required />
          </div>
          <button className="btn-primary" type="submit" disabled={loading} style={{ width: '100%', padding: '14px', fontSize: '14px', marginTop: '4px' }}>
            {loading ? 'AUTHENTICATING...' : 'SIGN IN →'}
          </button>
        </form>
        <div style={{ marginTop: '20px', fontFamily: 'Space Mono, monospace', fontSize: '12px', color: '#444' }}>
          No account? <Link to="/signup" style={{ color: '#e8ff00' }}>CREATE ONE</Link>
        </div>
      </div>
    </div>
  );
}
