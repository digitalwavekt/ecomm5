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
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signin(form.mobile, form.password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a', padding: '40px 16px' }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '32px', fontWeight: 300, color: '#f0ebe0', letterSpacing: '0.1em' }}>LUXE NOIR</div>
          <div style={{ fontSize: '8px', letterSpacing: '0.3em', color: '#c9a84c', textTransform: 'uppercase' }}>Welcome Back</div>
          <div className="divider" />
        </div>

        <div style={{ background: '#111', border: '1px solid #2a2520', padding: '40px' }}>
          {error && (
            <div style={{ background: 'rgba(207,102,121,0.1)', border: '1px solid rgba(207,102,121,0.3)', color: '#cf6679', padding: '10px 14px', fontSize: '12px', marginBottom: '20px' }}>
              {error}
            </div>
          )}

          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#9a9080', marginBottom: '6px' }}>
                Mobile Number
              </label>
              <input className="input" type="tel" value={form.mobile} onChange={e => setForm({ ...form, mobile: e.target.value })} placeholder="10-digit mobile number" required />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#9a9080', marginBottom: '6px' }}>
                Password
              </label>
              <input className="input" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Your password" required />
            </div>

            <button className="btn-primary" type="submit" disabled={loading} style={{ marginTop: '8px' }}>
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '12px', color: '#5a5550' }}>
            New to Luxe Noir?{' '}
            <Link to="/signup" style={{ color: '#c9a84c' }}>Create Account</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
