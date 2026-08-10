import React from 'react';

export default function PaymentDetail({ method, bookingRef, onConfirm }) {
  return (
    <div className="payment-detail panel-card">
      <h3 className="section-title">Detail Pembayaran</h3>
      <p className="mono-tag">Ref: {bookingRef}</p>
      
      {method === 'transfer' && (
        <div className="payment-transfer section-block">
          <p><strong>Metode:</strong> Transfer Bank</p>
          <p><strong>Total:</strong> Sesuai layanan yang dipilih</p>
          
          <div className="bank-options">
            <div className="bank-option">
              <strong>BCA</strong>
              <span>VA: 8801 0812 3456 7890</span>
            </div>
            <div className="bank-option">
              <strong>Mandiri</strong>
              <span>VA: 8901 0812 3456 7890</span>
            </div>
            <div className="bank-option">
              <strong>BRI</strong>
              <span>VA: 8701 0812 3456 7890</span>
            </div>
          </div>
          
          <div className="payment-instructions">
            <h4>Instruksi Transfer:</h4>
            <ol>
              <li>Pilih bank tujuan transfer.</li>
              <li>Masukkan nomor Virtual Account (VA).</li>
              <li>Pastikan nama penerima adalah Pronindo.</li>
              <li>Selesaikan pembayaran sesuai tagihan.</li>
            </ol>
          </div>
        </div>
      )}

      {method === 'ewallet' && (
        <div className="payment-ewallet section-block">
          <p><strong>Metode:</strong> E-Wallet (QRIS)</p>
          <p><strong>Total:</strong> Sesuai layanan yang dipilih</p>
          
          <div className="qr-placeholder" style={{
            width: '200px',
            height: '200px',
            border: '2px solid var(--line)',
            background: 'repeating-linear-gradient(45deg, var(--paper), var(--paper) 10px, var(--line) 10px, var(--line) 20px)',
            margin: '20px auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            color: 'var(--muted)'
          }}>
            QR Placeholder
          </div>
          
          <div className="payment-instructions">
            <h4>Instruksi:</h4>
            <p>Buka aplikasi e-wallet → Scan QR → Konfirmasi pembayaran</p>
          </div>
        </div>
      )}

      <div className="payment-warning section-block" style={{ padding: '1rem', background: '#fff3cd', color: '#856404', borderRadius: 'var(--radius)', marginTop: '1rem' }}>
        ⚠️ Ini adalah simulasi — tidak ada pembayaran asli yang diproses
      </div>

      <button className="btn-amber" onClick={onConfirm} style={{ width: '100%', marginTop: '1.5rem' }}>
        Saya Sudah Bayar
      </button>
    </div>
  );
}
