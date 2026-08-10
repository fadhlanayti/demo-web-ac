import { useState } from 'react'
import { SERVICES, WHATSAPP_NUMBER } from '../data/services'
import { useAuth } from '../context/AuthContext'
import PaymentDetail from './PaymentDetail'

const STORAGE_KEY = 'pdt_bookings'

const serviceIcons = {
  'instalasi': '🔧',
  'perawatan': '❄️',
  'cuci': '💧',
  'perbaikan': '🛠️',
  'freon': '🌬️',
  'bongkar-pasang': '🏗️'
}

function makeRef() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  const rand = Math.floor(100 + Math.random() * 900)
  return `PDT-${y}${m}${d}-${rand}`
}

const initialForm = {
  serviceId: SERVICES[0].id,
  name: '',
  phone: '',
  address: '',
  date: '',
  note: '',
}

export default function BookingForm() {
  const { user } = useAuth()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [confirmed, setConfirmed] = useState(null)
  
  const [paymentStep, setPaymentStep] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState(null)
  const [tempRef, setTempRef] = useState('')

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Nama wajib diisi.'
    if (!/^0[0-9]{8,14}$/.test(form.phone.trim())) next.phone = 'Nomor WhatsApp tidak valid, gunakan awalan 0.'
    if (!form.address.trim()) next.address = 'Alamat servis wajib diisi.'
    if (!form.date) next.date = 'Pilih tanggal servis.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setTempRef(makeRef())
    setPaymentStep(true)
  }

  const saveBooking = (method, status) => {
    const service = SERVICES.find((s) => s.id === form.serviceId)
    const booking = {
      ref: tempRef,
      ...form,
      serviceLabel: service.label,
      paymentMethod: method,
      paymentStatus: status,
      orderStatus: 'received',
      userId: user ? user.id : null,
      createdAt: new Date().toISOString()
    }

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      localStorage.setItem(STORAGE_KEY, JSON.stringify([booking, ...existing]))
    } catch {
      // ignore
    }

    setConfirmed(booking)
    setPaymentStep(false)
  }

  const handlePaymentMethodSelect = (method) => {
    setPaymentMethod(method)
    if (method === 'cod') {
      saveBooking('cod', 'cod')
    }
  }

  const handlePaymentConfirm = () => {
    saveBooking(paymentMethod, 'waiting_verification')
  }

  const resetForm = () => {
    setForm(initialForm)
    setErrors({})
    setConfirmed(null)
    setPaymentStep(false)
    setPaymentMethod(null)
  }

  const waMessage = confirmed
    ? encodeURIComponent(
        `Halo Pronindo Dawisha Teknik, saya ingin konfirmasi booking:\n` +
          `No. Booking: ${confirmed.ref}\n` +
          `Layanan: ${confirmed.serviceLabel}\n` +
          `Nama: ${confirmed.name}\n` +
          `Alamat: ${confirmed.address}\n` +
          `Tanggal diinginkan: ${confirmed.date}\n` +
          (confirmed.note ? `Catatan: ${confirmed.note}\n` : '')
      )
    : ''

  return (
    <section id="booking" className="section-block">
      <div className="container-app">
        <p className="mono-tag">Booking</p>
        <h2 className="section-title">Jadwalkan servis Anda</h2>
        <p className="section-copy">
          Isi form di bawah, kami konfirmasi jadwal dan estimasi biaya lewat WhatsApp sebelum teknisi berangkat.
        </p>

        <div className="booking-panel mt-4">
          {confirmed ? (
            <div className="booking-confirm">
              <span className="mono-tag">Booking Diterima</span>
              <p className="confirm-ref">{confirmed.ref}</p>
              <p className="confirm-detail">
                {confirmed.serviceLabel} · {confirmed.date || '-'}
              </p>
              <p className="confirm-note">
                Simpan nomor booking ini. Tekan tombol di bawah untuk mengirim detail ke WhatsApp kami
                supaya jadwal Anda segera dikonfirmasi.
              </p>
              <div className="hero-actions">
                <a
                  className="btn-amber"
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Kirim ke WhatsApp
                </a>
                <button type="button" className="btn-outline-deep" onClick={resetForm}>
                  Buat Booking Lain
                </button>
              </div>
            </div>
          ) : paymentStep ? (
            <div className="payment-step">
              <h3 className="section-title" style={{ fontSize: '1.2rem' }}>Pilih Metode Pembayaran</h3>
              <div className="payment-options">
                <div 
                  className={`payment-option ${paymentMethod === 'transfer' ? 'is-selected' : ''}`}
                  onClick={() => handlePaymentMethodSelect('transfer')}
                >
                  <span className="payment-option-icon">🏦</span>
                  <span className="payment-option-label">Transfer Bank</span>
                </div>
                <div 
                  className={`payment-option ${paymentMethod === 'ewallet' ? 'is-selected' : ''}`}
                  onClick={() => handlePaymentMethodSelect('ewallet')}
                >
                  <span className="payment-option-icon">📱</span>
                  <span className="payment-option-label">E-Wallet</span>
                </div>
                <div 
                  className={`payment-option ${paymentMethod === 'cod' ? 'is-selected' : ''}`}
                  onClick={() => handlePaymentMethodSelect('cod')}
                >
                  <span className="payment-option-icon">💵</span>
                  <span className="payment-option-label">Bayar di Tempat</span>
                </div>
              </div>
              
              {(paymentMethod === 'transfer' || paymentMethod === 'ewallet') && (
                <PaymentDetail 
                  method={paymentMethod} 
                  bookingRef={tempRef} 
                  onConfirm={handlePaymentConfirm} 
                />
              )}
              
              <button 
                type="button" 
                className="btn-outline-deep mt-4" 
                onClick={() => { setPaymentStep(false); setPaymentMethod(null); }}
              >
                Kembali ke Form
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <fieldset className="form-group-block">
                <legend className="mono-tag">Pilih Layanan</legend>
                <div className="service-select-grid">
                  {SERVICES.map((s) => (
                    <label
                      key={s.id}
                      className={`service-select-option ${form.serviceId === s.id ? 'is-selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name="service"
                        value={s.id}
                        checked={form.serviceId === s.id}
                        onChange={update('serviceId')}
                        className="sr-only"
                      />
                      <span className="service-icon-lg">{serviceIcons[s.id] || '✨'}</span>
                      <span className="service-label-text">{s.label}</span>
                      {form.serviceId === s.id && <span className="service-check">✓</span>}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="row g-3 mt-1">
                <div className="col-12 col-md-6">
                  <label className="form-label-app" htmlFor="name">Nama</label>
                  <input
                    id="name"
                    className={`form-control-app ${errors.name ? 'is-invalid-app' : ''}`}
                    value={form.name}
                    onChange={update('name')}
                    placeholder="Nama lengkap"
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label-app" htmlFor="phone">Nomor WhatsApp</label>
                  <input
                    id="phone"
                    className={`form-control-app ${errors.phone ? 'is-invalid-app' : ''}`}
                    value={form.phone}
                    onChange={update('phone')}
                    placeholder="08xxxxxxxxxx"
                    inputMode="numeric"
                  />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>

                <div className="col-12">
                  <label className="form-label-app" htmlFor="address">Alamat Servis</label>
                  <input
                    id="address"
                    className={`form-control-app ${errors.address ? 'is-invalid-app' : ''}`}
                    value={form.address}
                    onChange={update('address')}
                    placeholder="Jalan, nomor rumah, kelurahan, kota"
                  />
                  {errors.address && <span className="field-error">{errors.address}</span>}
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label-app" htmlFor="date">Tanggal Diinginkan</label>
                  <input
                    id="date"
                    type="date"
                    className={`form-control-app ${errors.date ? 'is-invalid-app' : ''}`}
                    value={form.date}
                    onChange={update('date')}
                  />
                  {errors.date && <span className="field-error">{errors.date}</span>}
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label-app" htmlFor="note">Catatan (opsional)</label>
                  <input
                    id="note"
                    className="form-control-app"
                    value={form.note}
                    onChange={update('note')}
                    placeholder="Contoh: 2 unit AC split, lantai 2"
                  />
                </div>
              </div>

              <button type="submit" className="btn-amber mt-4">Lanjut ke Pembayaran</button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
