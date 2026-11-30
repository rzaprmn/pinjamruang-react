import { useState } from "react";
import { DAFTAR_RUANGAN, KATEGORI_LIST } from "./data/ruanganData";
import FilterKategori from "./components/FilterKategori";
import DaftarRuangan from "./components/DaftarRuangan";
import "./App.css";

export default function App() {
  // State 1: Kategori filter aktif
  const [kategori, setKategori] = useState("Semua");

  // State 2: Ruangan yang sedang dipilih oleh mahasiswa/organisasi
  const [ruangTerpilih, setRuangTerpilih] = useState(null);

  // State 3: Kata kunci pencarian nama ruangan
  const [pencarian, setPencarian] = useState("");

  // Derived State (Data Turunan): Filter daftar ruangan tanpa menyimpan state ganda
  const ruanganTerfilter = DAFTAR_RUANGAN.filter((ruang) => {
    const cocokKategori = kategori === "Semua" || ruang.kategori === kategori;
    const cocokCari = ruang.nama.toLowerCase().includes(pencarian.toLowerCase()) ||
                      ruang.lokasi.toLowerCase().includes(pencarian.toLowerCase());
    return cocokKategori && cocokCari;
  });

  return (
    <div className="app-wadah">
      {/* Header Utama */}
      <header className="header-utama">
        <div className="kontainer header-konten">
          <div className="logo-brand">
            <span className="logo-ikon">🏛️</span>
            <h1>PinjamRuang <span>ITTS</span></h1>
          </div>
          <span className="badge-semester">Frontend Lab · PT M9 (React 19)</span>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="kontainer main-konten">
        <section className="hero-seksi">
          <h2>Katalog & Ketersediaan Ruang Kampus</h2>
          <p>
            Implementasi komponen React dari <strong>Wireframe Layar 3 Tugas 1</strong>.
            Cek ketersediaan Lab Komputer, Auditorium, dan Ruang Rapat secara real-time.
          </p>
        </section>

        {/* Kontrol Pencarian & Filter Kategori */}
        <div className="kontrol-filter-wadah">
          <div className="input-cari-wadah">
            <input
              type="search"
              placeholder="🔍 Cari nama ruangan atau gedung..."
              value={pencarian}
              onChange={(e) => setPencarian(e.target.value)}
              className="input-cari"
              aria-label="Cari ruangan"
            />
          </div>

          {/* Komponen 1: FilterKategori */}
          <FilterKategori
            daftarKategori={KATEGORI_LIST}
            kategoriAktif={kategori}
            onPilihKategori={(kat) => setKategori(kat)}
          />
        </div>

        {/* Notifikasi / Ringkasan Pilihan Ruangan Aktif */}
        {ruangTerpilih && (
          <aside className="banner-terpilih" aria-live="polite">
            <div className="banner-teks">
              <span>Ruangan Terpilih:</span>
              <strong>{ruangTerpilih.nama}</strong> ({ruangTerpilih.lokasi})
            </div>
            <button
              type="button"
              className="tombol-batal-pilih"
              onClick={() => setRuangTerpilih(null)}
            >
              Batalkan Pilihan ✕
            </button>
          </aside>
        )}

        {/* Komponen 2: DaftarRuangan (merender daftar kartu dengan map & key) */}
        <DaftarRuangan
          daftarRuang={ruanganTerfilter}
          ruangTerpilih={ruangTerpilih}
          onPilihRuang={(ruang) => setRuangTerpilih(ruang)}
        />
      </main>

      {/* Footer */}
      <footer className="footer-utama">
        <div className="kontainer">
          <p>© 2026 PinjamRuang ITTS — Bagian Sarana & Prasarana Institut Teknologi Telkom Surabaya.</p>
        </div>
      </footer>
    </div>
  );
}
