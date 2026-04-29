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
    <div style={{ minHeight: '100vh', background: 'radial-gradient(ellipse at center, #200040 0%, #0e0015 70%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 16px' }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '28px', fontWeight: 900, marginBottom: '4px' }}>
          <span style={{ background: 'linear-gradient(90deg, #bf5fff, #ff2dfc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>RETRO</span>
          <span style={{ color: '#00f5ff', textShadow: '0 0 10px rgba(0,245,255,0.8)' }}>ZONE</span>
        </div>
        <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '10px', color: '#604880', letterSpacing: '0.15em', marginBottom: '36px' }}>◈ ACCESS YOUR ACCOUNT ◈</div>

        {error && (
          <div style={{ background: 'rgba(255,45,252,0.1)', border: '1.5px solid #ff2dfc', color: '#ff2dfc', padding: '12px 16px', fontFamily: 'Rajdhani, sans-serif', fontSize: '14px', fontWeight: 600, marginBottom: '20px', boxShadow: '0 0 10px rgba(255,45,252,0.2)' }}>{error}</div>
        )}

        <div style={{ background: '#130020', border: '1.5px solid rgba(191,95,255,0.3)', padding: '36px', boxShadow: '0 0 30px rgba(191,95,255,0.1)' }}>
          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {[{ label: 'MOBILE NUMBER', name: 'mobile', type: 'tel', ph: '10-digit mobile' }, { label: 'PASSWORD', name: 'password', type: 'password', ph: '••••••••' }].map(f => (
              <div key={f.name}>
                <label style={{ display: 'block', fontFamily: 'Orbitron, sans-serif', fontSize: '9px', color: '#bf5fff', letterSpacing: '0.15em', marginBottom: '8px', textShadow: '0 0 6px rgba(191,95,255,0.5)' }}>{f.label}</label>
                <input className="input" type={f.type} value={form[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.value })} placeholder={f.ph} required />
              </div>
            ))}
            <button className="btn-primary" type="submit" disabled={loading} style={{ width: '100%', padding: '14px', fontSize: '13px', marginTop: '4px' }}>
              {loading ? 'AUTHENTICATING...' : 'ENTER THE ZONE →'}
            </button>
          </form>
          <div style={{ marginTop: '24px', fontFamily: 'Orbitron, sans-serif', fontSize: '9px', color: '#604880', letterSpacing: '0.1em', textAlign: 'center' }}>
            NEW PLAYER? <Link to="/signup" style={{ color: '#00f5ff', textShadow: '0 0 6px rgba(0,245,255,0.5)' }}>CREATE ACCOUNT</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
