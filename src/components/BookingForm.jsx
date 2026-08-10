import { useState, useEffect } from 'react'
import { SERVICES, WHATSAPP_NUMBER } from '../data/services'
import { useAuth } from '../context/AuthContext'

const STORAGE_KEY = 'pdt_bookings'

const serviceIcons = {
  'instalasi': '🔧',
  'perawatan': '❄️',
  'cuci': '💧',
  'perbaikan': '🛠️',
  'freon': '🌬️',
  'bongkar-pasang': '🏗️'
}

const PRICING_VARIANTS = {
  'instalasi': [
    { id: 'inst-1', label: 'Standar (Pipa 3m)', price: 350000 },
    { id: 'inst-2', label: 'Tanam Pipa (Custom)', price: 450000 },
  ],
  'perawatan': [
    { id: 'prwt-1', label: 'Standar Cek & Bersih', price: 100000 },
  ],
  'cuci': [
    { id: 'cuci-1', label: 'AC 0.5 - 1 PK', price: 75000 },
    { id: 'cuci-2', label: 'AC 1.5 - 2 PK', price: 100000 },
  ],
  'perbaikan': [
    { id: 'prbk-1', label: 'Pengecekan & Analisa', price: 150000 },
  ],
  'freon': [
    { id: 'fr-1', label: 'Isi Ulang R32/R410', price: 250000 },
    { id: 'fr-2', label: 'Isi Ulang R22', price: 200000 },
  ],
  'bongkar-pasang': [
    { id: 'bp-1', label: 'AC 0.5 - 1 PK', price: 450000 },
    { id: 'bp-2', label: 'AC 1.5 - 2 PK', price: 600000 },
  ]
}

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price)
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
  variantId: PRICING_VARIANTS[SERVICES[0].id][0].id,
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
  const [isProcessing, setIsProcessing] = useState(false)
  const [tempRef, setTempRef] = useState('')

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  const updateService = (id) => {
    setForm(f => ({ ...f, serviceId: id, variantId: PRICING_VARIANTS[id][0].id }))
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

  const saveBooking = () => {
    const service = SERVICES.find((s) => s.id === form.serviceId)
    const variant = PRICING_VARIANTS[form.serviceId].find(v => v.id === form.variantId)
    
    const booking = {
      ref: tempRef,
      ...form,
      serviceLabel: service.label,
      variantLabel: variant.label,
      price: variant.price,
      paymentMethod: 'gateway',
      paymentStatus: 'paid',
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
    setIsProcessing(false)
  }

  const simulatePayment = () => {
    setIsProcessing(true)
    setTimeout(() => {
      saveBooking()
    }, 2500)
  }

  const resetForm = () => {
    setForm(initialForm)
    setErrors({})
    setConfirmed(null)
    setPaymentStep(false)
    setIsProcessing(false)
  }

  const selectedVariant = PRICING_VARIANTS[form.serviceId].find(v => v.id === form.variantId)

  const waMessage = confirmed
    ? encodeURIComponent(
        `Halo Pronindo Dawisha Teknik, pesanan saya sudah dibayar via sistem:\n` +
          `No. Booking: ${confirmed.ref}\n` +
          `Layanan: ${confirmed.serviceLabel} (${confirmed.variantLabel})\n` +
          `Total: ${formatPrice(confirmed.price)}\n` +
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
          Isi form di bawah, pilih varian harga, lalu bayar dengan mudah melalui sistem kami.
        </p>

        <div className="booking-panel mt-4">
          {confirmed ? (
            <div className="booking-confirm">
              <span className="mono-tag" style={{ color: 'var(--cool)', background: 'var(--cool-tint)', padding: '4px 8px', borderRadius: '4px' }}>✅ Pembayaran Berhasil</span>
              <p className="confirm-ref">{confirmed.ref}</p>
              <p className="confirm-detail">
                {confirmed.serviceLabel} ({confirmed.variantLabel}) · {confirmed.date || '-'}
              </p>
              <p className="confirm-note">
                Simpan nomor booking ini. Anda sudah membayar sebesar {formatPrice(confirmed.price)}. Tekan tombol di bawah untuk menginfokan detail ke WhatsApp kami agar jadwal segera dikonfirmasi oleh teknisi.
              </p>
              <div className="hero-actions">
                <a
                  className="btn-amber"
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Info ke WhatsApp
                </a>
                <button type="button" className="btn-outline-deep" onClick={resetForm}>
                  Buat Booking Lain
                </button>
              </div>
            </div>
          ) : paymentStep ? (
            <div className="payment-gateway-wrapper">
              <div className="payment-gateway-card">
                <div className="pg-header">
                  <span className="pg-logo">SecurePay</span>
                  <span className="pg-amount">{formatPrice(selectedVariant.price)}</span>
                </div>
                
                {isProcessing ? (
                  <div className="pg-processing">
                    <div className="pg-spinner"></div>
                    <p>Memproses pembayaran...</p>
                    <small>Mohon jangan tutup halaman ini</small>
                  </div>
                ) : (
                  <div className="pg-body">
                    <p className="pg-desc">Selesaikan pembayaran untuk pesanan <strong>{tempRef}</strong> sejumlah <strong>{formatPrice(selectedVariant.price)}</strong>.</p>
                    
                    <div className="pg-sim-warning">
                      ⚠️ Ini adalah simulasi Payment Gateway. Klik tombol di bawah untuk menyimulasikan pembayaran yang berhasil.
                    </div>

                    <button onClick={simulatePayment} className="btn-amber w-100" style={{ padding: '14px', fontSize: '1rem' }}>
                      Bayar Sekarang
                    </button>
                    
                    <button 
                      type="button" 
                      className="btn-outline-deep w-100 mt-2" 
                      onClick={() => setPaymentStep(false)}
                      style={{ border: 'none' }}
                    >
                      Batal & Kembali
                    </button>
                  </div>
                )}
              </div>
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
                        onChange={() => updateService(s.id)}
                        className="sr-only"
                      />
                      <span className="service-icon-lg">{serviceIcons[s.id] || '✨'}</span>
                      <span className="service-label-text">{s.label}</span>
                      {form.serviceId === s.id && <span className="service-check">✓</span>}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="form-group-block mt-4">
                <legend className="mono-tag">Varian & Harga</legend>
                <div className="variant-select-grid">
                  {PRICING_VARIANTS[form.serviceId].map((v) => (
                    <label
                      key={v.id}
                      className={`variant-select-option ${form.variantId === v.id ? 'is-selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name="variant"
                        value={v.id}
                        checked={form.variantId === v.id}
                        onChange={update('variantId')}
                        className="sr-only"
                      />
                      <span className="variant-label-text">{v.label}</span>
                      <span className="variant-price-text">{formatPrice(v.price)}</span>
                      {form.variantId === v.id && <span className="service-check">✓</span>}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="row g-3 mt-3">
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

              <div className="mt-4 pt-3" style={{ borderTop: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span className="mono-tag" style={{ display: 'block' }}>Total Pembayaran</span>
                  <strong style={{ fontSize: '1.4rem', color: 'var(--deep)' }}>{formatPrice(selectedVariant.price)}</strong>
                </div>
                <button type="submit" className="btn-amber">Lanjut Pembayaran</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
