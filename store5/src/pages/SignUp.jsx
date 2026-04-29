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
    <div style={{ minHeight: '100vh', background: 'radial-gradient(ellipse at center, #200040 0%, #0e0015 70%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 16px' }}>
      <div style={{ width: '100%', maxWidth: '440px' }}>
        <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '28px', fontWeight: 900, marginBottom: '4px' }}>
          <span style={{ background: 'linear-gradient(90deg, #bf5fff, #ff2dfc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>RETRO</span>
          <span style={{ color: '#00f5ff', textShadow: '0 0 10px rgba(0,245,255,0.8)' }}>ZONE</span>
        </div>
        <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '10px', color: '#604880', letterSpacing: '0.15em', marginBottom: '36px' }}>◈ JOIN THE ZONE ◈</div>
        {error && (
          <div style={{ background: 'rgba(255,45,252,0.1)', border: '1.5px solid #ff2dfc', color: '#ff2dfc', padding: '12px 16px', fontFamily: 'Rajdhani, sans-serif', fontSize: '14px', fontWeight: 600, marginBottom: '20px' }}>{error}</div>
        )}
        <div style={{ background: '#130020', border: '1.5px solid rgba(191,95,255,0.3)', padding: '36px', boxShadow: '0 0 30px rgba(191,95,255,0.1)' }}>
          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[{ label: 'FULL NAME', name: 'name', type: 'text', ph: 'Your name' }, { label: 'MOBILE', name: 'mobile', type: 'tel', ph: '10-digit number' }, { label: 'EMAIL (OPTIONAL)', name: 'email', type: 'email', ph: 'email@example.com' }, { label: 'PASSWORD', name: 'password', type: 'password', ph: 'min 6 characters' }, { label: 'CONFIRM PASSWORD', name: 'confirm', type: 'password', ph: 'repeat password' }].map(f => (
              <div key={f.name}>
                <label style={{ display: 'block', fontFamily: 'Orbitron, sans-serif', fontSize: '9px', color: '#bf5fff', letterSpacing: '0.15em', marginBottom: '6px', textShadow: '0 0 6px rgba(191,95,255,0.5)' }}>{f.label}</label>
                <input className="input" type={f.type} value={form[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.value })} placeholder={f.ph} required={f.name !== 'email'} />
              </div>
            ))}
            <button className="btn-primary" type="submit" disabled={loading} style={{ width: '100%', padding: '14px', fontSize: '13px', marginTop: '4px' }}>
              {loading ? 'CREATING...' : 'JOIN RETROZONE →'}
            </button>
          </form>
          <div style={{ marginTop: '24px', fontFamily: 'Orbitron, sans-serif', fontSize: '9px', color: '#604880', letterSpacing: '0.1em', textAlign: 'center' }}>
            ALREADY A MEMBER? <Link to="/signin" style={{ color: '#00f5ff', textShadow: '0 0 6px rgba(0,245,255,0.5)' }}>SIGN IN</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
