import acHeroImg from '../assets/ac_hero.jpg'

export default function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="container-app hero-grid">
        <div>
          <p className="mono-tag">Servis AC · Area Jabodetabek</p>
          <h1 className="hero-title">
            Teknisi AC datang<br />ke lokasi, terjadwal.
          </h1>
          <p className="hero-copy">
            Instalasi, cuci, perbaikan, sampai isi freon — booking online, lalu
            kami konfirmasi jadwal lewat WhatsApp. Tidak perlu telepon bolak-balik.
          </p>
          <div className="hero-actions">
            <a href="#booking" className="btn-amber">Booking Servis</a>
            <a href="#layanan" className="btn-outline-deep">Lihat Layanan</a>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img src={acHeroImg} alt="AC Placeholder" className="hero-image" />
        </div>
      </div>
    </section>
  )
}
