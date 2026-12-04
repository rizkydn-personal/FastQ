import './marketing.css';
import previewImage from '../../../assets/branding/preview.webp';

const features = [
  {
    number: '01',
    icon: 'ph-shopping-cart-simple',
    title: 'Transaksi praktis',
    description:
      'Pilih produk, atur keranjang, dan selesaikan pembayaran dengan alur kasir yang ringkas.',
    detail: 'Tunai · QRIS · Piutang',
  },
  {
    number: '02',
    icon: 'ph-package',
    title: 'Operasional teratur',
    description: 'Pantau stok, shift, kas, dan aktivitas pengguna dari satu aplikasi.',
    detail: 'Stok · Shift · Kas',
  },
  {
    number: '03',
    icon: 'ph-chart-line-up',
    title: 'Laporan penjualan',
    description: 'Lihat ringkasan penjualan dan performa outlet dengan data yang mudah dibaca.',
    detail: 'Ringkasan · Produk · Ekspor',
  },
];

const steps = [
  ['01', 'Siapkan katalog', 'Atur produk, harga, dan stok toko Anda.'],
  ['02', 'Mulai bertransaksi', 'Layani pembeli lewat alur kasir yang sederhana.'],
  ['03', 'Pantau usaha', 'Tinjau laporan dan operasional dari dashboard pemilik.'],
];

export default function MarketingLanding() {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <main className="marketing-page" id="beranda">
      <div className="landing-ambient" aria-hidden="true">
        <span />
        <span />
      </div>

      <header className="marketing-header">
        <nav className="marketing-nav" aria-label="Navigasi utama">
          <a className="marketing-brand" href="#beranda" aria-label="FastQ, beranda">
            <img src={`${baseUrl}fastq-mark.png`} alt="" />
            <span>FastQ</span>
          </a>
          <div className="marketing-nav-links">
            <a href="#beranda">Beranda</a>
            <a href="#fitur">Fitur</a>
            <a href="#cara-kerja">Cara kerja</a>
            <a href="#tentang">Tentang</a>
          </div>
          <a className="marketing-login" href="/dashboard">
            Masuk <i className="ph-bold ph-arrow-up-right" aria-hidden="true" />
          </a>
        </nav>
      </header>

      <div className="marketing-content">
        <section className="marketing-hero" aria-labelledby="landing-title">
          <div className="marketing-copy">
            <span className="marketing-eyebrow">Aplikasi kasir &amp; operasional toko</span>
            <h1 id="landing-title">
              Urus toko lebih cepat.
              <br />
              <span>Fokus pada transaksi.</span>
            </h1>
            <p>
              Kelola penjualan, stok, shift, dan laporan toko lewat satu aplikasi kasir yang siap
              dipakai di berbagai perangkat.
            </p>
            <div className="marketing-actions">
              <a className="primary-action" href="/pos">
                Buka aplikasi kasir <i className="ph-bold ph-arrow-right" aria-hidden="true" />
              </a>
              <a className="secondary-action" href="/dashboard">
                Dashboard pemilik
              </a>
              <a
                className="download-action"
                href="https://github.com/rizkydn-personal/FastQ/releases"
                target="_blank"
                rel="noreferrer"
              >
                <i className="ph-fill ph-android-logo" aria-hidden="true" />
                Download aplikasi Android
                <i className="ph-bold ph-download-simple" aria-hidden="true" />
              </a>
            </div>
            <div className="marketing-note">
              <span className="note-icon">
                <i className="ph-bold ph-check" aria-hidden="true" />
              </span>
              <span>
                <strong>Offline-first</strong> — dirancang untuk membantu transaksi tetap berjalan,
                bahkan saat koneksi internet terbatas.
              </span>
            </div>
          </div>

          <figure className="marketing-preview">
            <div className="preview-frame">
              <img
                src={previewImage}
                alt="Tampilan FastQ pada laptop dan ponsel"
                fetchPriority="high"
              />
            </div>
          </figure>
        </section>

        <section className="marketing-features" id="fitur" aria-label="Fitur FastQ">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-card-top">
                <span className="feature-icon">
                  <i className={`ph ${feature.icon}`} aria-hidden="true" />
                </span>
                <span className="feature-number">{feature.number}</span>
              </div>
              <div>
                <h2>{feature.title}</h2>
                <p>{feature.description}</p>
              </div>
              <div className="feature-detail">
                <span>{feature.detail}</span>
                <i className="ph-bold ph-arrow-up-right" aria-hidden="true" />
              </div>
            </article>
          ))}
        </section>

        <section className="marketing-steps" id="cara-kerja">
          <div className="section-heading">
            <span className="marketing-eyebrow">Alur penggunaan</span>
            <h2>Mulai operasional dalam 3 langkah</h2>
            <p>Dirancang ringkas agar staf kasir dan pemilik toko cepat terbiasa.</p>
          </div>
          <div className="steps-grid">
            {steps.map(([number, title, description]) => (
              <article className="step-card" key={number}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="marketing-about" id="tentang">
          <div className="about-orb" aria-hidden="true" />
          <div className="about-copy">
            <span>Tentang FastQ</span>
            <h2>Fokus pada kecepatan, kejelasan data, dan ketenangan operasional.</h2>
            <p>
              Untuk pemilik usaha ritel, kedai, dan toko harian yang membutuhkan sistem kasir
              sederhana untuk menjalankan kegiatan sehari-hari.
            </p>
          </div>
          <div className="about-actions">
            <a
              href="https://github.com/rizkydn-personal/FastQ/releases"
              target="_blank"
              rel="noreferrer"
            >
              <i className="ph-fill ph-android-logo" aria-hidden="true" />
              Download Android (APK)
              <i className="ph-bold ph-download-simple" aria-hidden="true" />
            </a>
            <a href="/pos">
              Coba Sekarang <i className="ph-bold ph-arrow-right" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>

      <footer className="marketing-footer">
        <a className="marketing-brand" href="#beranda" aria-label="FastQ, kembali ke atas">
          <span>FastQ</span>
        </a>
        <address className="marketing-contact" aria-label="Kontak FastQ">
          <a href="mailto:rizkydn.personal@gmail.com">
            <span>Email</span> rizkydn.personal@gmail.com
          </a>
          <a href="https://wa.me/6285135587584" target="_blank" rel="noreferrer">
            <span>WhatsApp</span> 085135587584
          </a>
        </address>
        <a href="#beranda">Kembali ke atas ↑</a>
      </footer>
    </main>
  );
}
