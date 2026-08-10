import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import StatusTimeline from '../components/StatusTimeline';

export default function RiwayatPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [expandedRef, setExpandedRef] = useState(null);

  useEffect(() => {
    if (user === null) {
      navigate('/login?redirect=/riwayat', { replace: true });
    } else if (user) {
      try {
        const allBookings = JSON.parse(localStorage.getItem('pdt_bookings') || '[]');
        const userBookings = allBookings.filter(b => b.userId === user.id);
        userBookings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setBookings(userBookings);
      } catch (err) {
        console.error(err);
      }
    }
  }, [user, navigate]);

  if (user === null) return null;

  const getStatusText = (status) => {
    switch(status) {
      case 'received': return 'Diterima';
      case 'confirmed': return 'Dikonfirmasi';
      case 'otw': return 'Menuju Lokasi';
      case 'completed': return 'Selesai';
      default: return status;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'received': return { bg: 'var(--cool-tint)', color: 'var(--deep)' };
      case 'confirmed': return { bg: '#fef3c7', color: 'var(--amber-dark)' };
      case 'otw': return { bg: '#fef3c7', color: 'var(--amber-dark)' };
      case 'completed': return { bg: '#dcfce7', color: '#166534' };
      default: return { bg: '#f3f4f6', color: '#374151' };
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

  const toggleExpand = (ref) => {
    setExpandedRef(expandedRef === ref ? null : ref);
  };

  return (
    <div className="section-block">
      <div className="container-app" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ marginBottom: '2rem' }}>
          <span className="mono-tag" style={{ color: 'var(--amber)' }}>Riwayat</span>
          <h2 className="section-title">Pesanan Anda</h2>
        </div>

        {bookings.length === 0 ? (
          <div style={{ textAlign: 'center', backgroundColor: 'var(--white)', padding: '3rem 2rem', borderRadius: 'var(--radius)', border: '1px solid var(--line)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
            <h3 style={{ color: 'var(--ink)', marginBottom: '0.5rem' }}>Belum ada pesanan</h3>
            <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>Booking layanan AC pertama Anda sekarang</p>
            <Link to="/" className="btn-amber" style={{ textDecoration: 'none', display: 'inline-block' }}>Booking Sekarang</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {bookings.map(booking => {
              const statusStyle = getStatusColor(booking.orderStatus);
              const isExpanded = expandedRef === booking.ref;
              
              return (
                <div key={booking.ref} className="riwayat-card" style={{ backgroundColor: 'var(--white)', borderRadius: 'var(--radius)', border: '1px solid var(--line)', overflow: 'hidden' }}>
                  <div 
                    onClick={() => toggleExpand(booking.ref)}
                    style={{ padding: '1.5rem', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--amber-dark)', fontWeight: 'bold' }}>{booking.ref}</span>
                      <span className="status-badge" style={{ 
                        padding: '0.25rem 0.75rem', 
                        borderRadius: '9999px', 
                        fontSize: '0.75rem', 
                        fontWeight: 'bold',
                        backgroundColor: statusStyle.bg,
                        color: statusStyle.color
                      }}>
                        {getStatusText(booking.orderStatus)}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ color: 'var(--ink)', fontSize: '1.125rem' }}>{booking.serviceLabel}</strong>
                      <span style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>{booking.date}</span>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="riwayat-detail" style={{ padding: '1.5rem', borderTop: '1px solid var(--line)', backgroundColor: 'var(--paper)' }}>
                      <div style={{ marginBottom: '2rem' }}>
                        <StatusTimeline currentStep={getStepFromStatus(booking.orderStatus)} variant="full" />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', textTransform: 'uppercase' }}>Alamat</span>
                          <span style={{ color: 'var(--ink)', fontSize: '0.875rem' }}>{booking.address}</span>
                        </div>
                        <div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', textTransform: 'uppercase' }}>Telepon</span>
                          <span style={{ color: 'var(--ink)', fontSize: '0.875rem' }}>{booking.phone}</span>
                        </div>
                        <div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', textTransform: 'uppercase' }}>Pembayaran</span>
                          <span style={{ color: 'var(--ink)', fontSize: '0.875rem' }}>
                            {booking.paymentMethod || '-'} ({booking.paymentStatus === 'paid' ? 'Lunas' : 'Belum'})
                          </span>
                        </div>
                        <div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--muted)', display: 'block', textTransform: 'uppercase' }}>Catatan</span>
                          <span style={{ color: 'var(--ink)', fontSize: '0.875rem' }}>{booking.note || '-'}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
