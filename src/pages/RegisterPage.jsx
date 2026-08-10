import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user !== null && user !== undefined) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Nama wajib diisi';
    if (!formData.email) {
      newErrors.email = 'Email wajib diisi';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format email tidak valid';
    }
    if (!/^0[0-9]{8,14}$/.test(formData.phone)) {
      newErrors.phone = 'Nomor WhatsApp tidak valid';
    }
    if (formData.password.length < 6) {
      newErrors.password = 'Password minimal 6 karakter';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Password tidak cocok';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setGeneralError('');
    
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    const result = await register({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password
    });
    setLoading(false);
    
    if (result.success) {
      navigate('/', { replace: true });
    } else {
      setGeneralError(result.error || 'Gagal mendaftar, silakan coba lagi');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="section-block">
      <div className="container-app" style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="auth-card" style={{ width: '100%', maxWidth: '440px', backgroundColor: 'var(--white)', border: '1px solid var(--line)', borderRadius: 'var(--radius)', padding: '2rem' }}>
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Buat Akun Baru</h2>
          <p style={{ textAlign: 'center', color: 'var(--muted)', marginBottom: '2rem' }}>Daftar untuk kemudahan booking dan tracking pesanan</p>
          
          {generalError && (
            <div className="auth-error" style={{ backgroundColor: '#fee2e2', color: '#ef4444', padding: '0.75rem', borderRadius: 'var(--radius)', marginBottom: '1rem', textAlign: 'center' }}>
              {generalError}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label className="form-label-app">Nama Lengkap</label>
              <input 
                type="text" 
                name="name"
                className="form-control-app" 
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="field-error" style={{ color: '#ef4444', fontSize: '0.875rem' }}>{errors.name}</span>}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label className="form-label-app">Email</label>
              <input 
                type="email" 
                name="email"
                className="form-control-app" 
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="field-error" style={{ color: '#ef4444', fontSize: '0.875rem' }}>{errors.email}</span>}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label className="form-label-app">No. WhatsApp</label>
              <input 
                type="tel" 
                name="phone"
                className="form-control-app" 
                placeholder="08xxxxxxxxxx"
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && <span className="field-error" style={{ color: '#ef4444', fontSize: '0.875rem' }}>{errors.phone}</span>}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label className="form-label-app">Password</label>
              <input 
                type="password" 
                name="password"
                className="form-control-app" 
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && <span className="field-error" style={{ color: '#ef4444', fontSize: '0.875rem' }}>{errors.password}</span>}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label className="form-label-app">Konfirmasi Password</label>
              <input 
                type="password" 
                name="confirmPassword"
                className="form-control-app" 
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && <span className="field-error" style={{ color: '#ef4444', fontSize: '0.875rem' }}>{errors.confirmPassword}</span>}
            </div>

            <button type="submit" className="btn-amber" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
              {loading ? 'Memproses...' : 'Daftar'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--muted)' }}>
            Sudah punya akun? <Link to="/login" style={{ color: 'var(--amber-dark)', fontWeight: 'bold', textDecoration: 'none' }}>Masuk</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
