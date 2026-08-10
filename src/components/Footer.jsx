import { WHATSAPP_NUMBER } from '../data/services'

export default function Footer() {
  return (
    <footer id="kontak" className="footer-app">
      <div className="container-app footer-grid">
        <div>
          <div className="logo-placeholder" style={{ borderColor: 'var(--white)', color: 'var(--white)' }}>LOGO</div>
          <p className="footer-copy">
            Spesialis pendingin dan tata udara — instalasi, perawatan, cuci, perbaikan,
            isi freon, dan bongkar pasang AC untuk rumah, kos, dan tempat usaha.
          </p>
        </div>

        <div>
          <p className="mono-tag" style={{ color: 'var(--cool-tint)' }}>Kontak</p>
          <a
            className="footer-link"
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp: 0877-4832-0953
          </a>
          <a
            className="footer-link"
            href="mailto:dimasxdarm26@gmail.com"
          >
            dimasxdarm26@gmail.com
          </a>
        </div>

        <div>
          <p className="mono-tag" style={{ color: 'var(--cool-tint)' }}>Area Layanan</p>
          <p className="footer-copy">
            Melayani panggilan servis di area Jabodetabek. Konfirmasi jangkauan lokasi
            Anda saat chat WhatsApp.
          </p>
        </div>
      </div>

      <div className="container-app footer-bottom">
        <span>© {new Date().getFullYear()} CV. Pronindo Dawisha Teknik</span>
      </div>
    </footer>
  )
}
