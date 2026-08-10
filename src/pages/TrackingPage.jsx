import React, { useState } from 'react';
import StatusTimeline from '../components/StatusTimeline';

const WHATSAPP_NUMBER = '6287748320953';

export default function TrackingPage() {
  const [searchRef, setSearchRef] = useState('');
  const [booking, setBooking] = useState(null);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchRef.trim()) return;
    
    setSearched(true);
    
    try {
      const bookings = JSON.parse(localStorage.getItem('pdt_bookings') || '[]');
      const found = bookings.find(b => b.ref.toLowerCase() === searchRef.trim().toLowerCase());
      setBooking(found || null);
      setError(!found);
    } catch (err) {
      console.error(err);
      setBooking(null);
      setError(true);
    }
  };

  const getStepFromStatus = (status) => {
    switch (status) {
      case 'received': return 0;
      case 'confirmed': return 1;
      case 'otw': return 2;
      case 'completed': return 3;
      default: return 0;
    }
  };

  const handleAdvanceStatus = () => {
    if (!booking) return;
    
    const statuses = ['received', 'confirmed', 'otw', 'completed'];
    const currentIndex = statuses.indexOf(booking.orderStatus);
    
    if (currentIndex >= 0 && currentIndex < statuses.length - 1) {
      const nextStatus = statuses[currentIndex + 1];
      const updatedBooking = { ...booking, orderStatus: nextStatus };
      
      try {
        const bookings = JSON.parse(localStorage.getItem('pdt_bookings') || '[]');
        const updatedBookings = bookings.map(b => b.ref === booking.ref ? updatedBooking : b);
        localStorage.setItem('pdt_bookings', JSON.stringify(updatedBookings));
        setBooking(updatedBooking);
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="section-block">
      <div className="container-app" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span className="mono-tag" style={{ color: 'var(--amber)' }}>Tracking</span>
          <h2 className="section-title">Lacak Pesanan Anda</h2>
          <p style={{ color: 'var(--muted)' }}>Masukkan nomor booking untuk melihat status pesanan</p>
        </div>

        <div className="tracking-search" style={{ backgroundColor: 'var(--white)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--line)', marginBottom: '2rem' }}>
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem' }}>
            <input 
              type="text" 
              className="form-control-app" 
              placeholder="Contoh: PDT-20260810-123" 
              style={{ fontFamily: 'var(--font-mono)', flex: 1 }}
              value={searchRef}
              onChange={(e) => setSearchRef(e.target.value)}
            />
            <button type="submit" className="btn-amber">Lacak Pesanan</button>
          </form>
        </div>

        {searched && booking && (
          <div className="tracking-result" style={{ backgroundColor: 'var(--white)', padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--line)' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h3 style={{ fontFamily: 'var(--font-mono)', color: 'var(--amber-dark)', fontSize: '1.25rem', marginBottom: '1.5rem' }}>{booking.ref}</h3>
              <StatusTimeline currentStep={getStepFromStatus(booking.orderStatus)} variant="full" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', padding: '1.5rem', backgroundColor: 'var(--paper)', borderRadius: 'var(--radius)', marginBottom: '2rem' }}>
              <div>
                <span style={{ fontSize: '0.875rem', color: 'var(--muted)', display: 'block' }}>Layanan</span>
                <strong style={{ color: 'var(--ink)' }}>{booking.serviceLabel}</strong>
              </div>
              <div>
                <span style={{ fontSize: '0.875rem', color: 'var(--muted)', display: 'block' }}>Tanggal</span>
                <strong style={{ color: 'var(--ink)' }}>{booking.date}</strong>
              </div>
              <div>
                <span style={{ fontSize: '0.875rem', color: 'var(--muted)', display: 'block' }}>Nama</span>
                <strong style={{ color: 'var(--ink)' }}>{booking.name}</strong>
              </div>
              <div>
                <span style={{ fontSize: '0.875rem', color: 'var(--muted)', display: 'block' }}>Alamat</span>
                <strong style={{ color: 'var(--ink)' }}>{booking.address}</strong>
              </div>
              <div>
                <span style={{ fontSize: '0.875rem', color: 'var(--muted)', display: 'block' }}>Metode Pembayaran</span>
                <strong style={{ color: 'var(--ink)' }}>{booking.paymentMethod || 'Belum dipilih'}</strong>
              </div>
              <div>
                <span style={{ fontSize: '0.875rem', color: 'var(--muted)', display: 'block' }}>Status Pembayaran</span>
                <span style={{ 
                  display: 'inline-block', 
                  padding: '0.25rem 0.5rem', 
                  borderRadius: '4px', 
                  fontSize: '0.875rem', 
                  backgroundColor: booking.paymentStatus === 'paid' ? '#dcfce7' : '#fef9c3',
                  color: booking.paymentStatus === 'paid' ? '#166534' : '#854d0e',
                  fontWeight: 'bold'
                }}>
                  {booking.paymentStatus === 'paid' ? 'Lunas' : 'Belum Lunas'}
                </span>
              </div>
            </div>

            <div style={{ textAlign: 'center', paddingTop: '1rem', borderTop: '1px solid var(--line)' }}>
              <button 
                onClick={handleAdvanceStatus} 
                className="btn-outline-deep" 
                disabled={booking.orderStatus === 'completed'}
                style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}
              >
                ⚡ Simulasi: Majukan Status
              </button>
            </div>
          </div>
        )}

        {searched && !booking && error && (
          <div className="tracking-error" style={{ textAlign: 'center', backgroundColor: '#fee2e2', padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid #fca5a5' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>❌</div>
            <h3 style={{ color: '#991b1b', marginBottom: '0.5rem' }}>Nomor booking tidak ditemukan</h3>
            <p style={{ color: '#7f1d1d', marginBottom: '1.5rem' }}>Pastikan format sudah benar (contoh: PDT-20260810-123)</p>
            <p style={{ color: '#7f1d1d', marginBottom: '1rem' }}>Jika masih bermasalah, hubungi kami via WhatsApp</p>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="btn-outline-deep" style={{ display: 'inline-block', textDecoration: 'none', backgroundColor: 'white' }}>
              Hubungi WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
