import { SERVICES } from '../data/services'
import acServiceImg from '../assets/ac_service.jpg'

export default function Services() {
  return (
    <section id="layanan" className="section-block">
      <div className="container-app">
        <p className="mono-tag">Layanan</p>
        <h2 className="section-title">Satu teknisi, enam jenis pekerjaan</h2>

        <div className="row g-3 mt-3">
          {SERVICES.map((s, i) => (
            <div className="col-12 col-sm-6 col-lg-4" key={s.id}>
              <div className="service-card">
                <img src={acServiceImg} alt="" className="service-card-img" />
                <span className="service-index">PDT-{String(i + 1).padStart(2, '0')}</span>
                <h3 className="service-name">{s.label}</h3>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
