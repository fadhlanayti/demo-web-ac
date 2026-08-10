const STEPS = [
  {
    n: '01',
    title: 'Isi form booking',
    desc: 'Pilih jenis layanan, alamat, dan jadwal yang Anda inginkan.',
  },
  {
    n: '02',
    title: 'Konfirmasi via WhatsApp',
    desc: 'Kami hubungi untuk pastikan detail dan estimasi biaya sebelum berangkat.',
  },
  {
    n: '03',
    title: 'Teknisi datang & kerja',
    desc: 'Servis dikerjakan di lokasi, unit diuji sebelum teknisi meninggalkan tempat.',
  },
]

export default function HowItWorks() {
  return (
    <section id="cara-kerja" className="section-block section-deep">
      <div className="container-app">
        <p className="mono-tag" style={{ color: 'var(--cool-tint)' }}>Cara Kerja</p>
        <h2 className="section-title section-title-light">Dari booking sampai teknisi pulang</h2>

        <div className="steps-container mt-4">
          <div className="row g-4 position-relative">
            {STEPS.map((s) => (
              <div className="col-12 col-md-4 step-col" key={s.n}>
                <div className="step-card">
                  <div className="step-number-wrap">
                    <span className="step-number">{s.n}</span>
                  </div>
                  <h3 className="step-title">{s.title}</h3>
                  <p className="step-desc">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
