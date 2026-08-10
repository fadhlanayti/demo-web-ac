import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user !== null && user !== undefined) {
      const redirectPath = searchParams.get('redirect') || '/';
      navigate(redirectPath, { replace: true });
    }
  }, [user, navigate, searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setGeneralError('');
    
    const newErrors = {};
    if (!email) newErrors.email = 'Email wajib diisi';
    if (!password) newErrors.password = 'Password wajib diisi';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);
    
    if (result.success) {
      const redirectPath = searchParams.get('redirect') || '/';
      navigate(redirectPath, { replace: true });
    } else {
      setGeneralError(result.error || 'Gagal login, periksa kembali email dan password');
    }
  };

  return (
    <div className="section-block">
      <div className="container-app" style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="auth-card" style={{ width: '100%', maxWidth: '440px', backgroundColor: 'var(--white)', border: '1px solid var(--line)', borderRadius: 'var(--radius)', padding: '2rem' }}>
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Masuk ke Akun Anda</h2>
          <p style={{ textAlign: 'center', color: 'var(--muted)', marginBottom: '2rem' }}>Masuk untuk melihat riwayat pesanan dan booking lebih cepat</p>
          
          {generalError && (
            <div className="auth-error" style={{ backgroundColor: '#fee2e2', color: '#ef4444', padding: '0.75rem', borderRadius: 'var(--radius)', marginBottom: '1rem', textAlign: 'center' }}>
              {generalError}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label className="form-label-app">Email</label>
              <input 
                type="email" 
                className="form-control-app" 
                placeholder="contoh@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && <span className="field-error" style={{ color: '#ef4444', fontSize: '0.875rem' }}>{errors.email}</span>}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label className="form-label-app">Password</label>
              <input 
                type="password" 
                className="form-control-app" 
                placeholder="Minimal 6 karakter"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && <span className="field-error" style={{ color: '#ef4444', fontSize: '0.875rem' }}>{errors.password}</span>}
            </div>

            <button type="submit" className="btn-amber" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
              {loading ? 'Memproses...' : 'Masuk'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--muted)' }}>
            Belum punya akun? <Link to="/register" style={{ color: 'var(--amber-dark)', fontWeight: 'bold', textDecoration: 'none' }}>Daftar sekarang</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
