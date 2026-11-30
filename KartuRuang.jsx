import { useState } from "react";

/**
 * KOMPONEN 3: KartuRuang
 * Tanggung Jawab: Menampilkan satu kartu ruangan dengan gambar, badge, fasilitas, dan aksi booking.
 * Props:
 *  - ruang: objek data spesifikasi ruangan (id, nama, lokasi, kapasitas, fasilitas, sop)
 *  - isTerpilih: boolean penanda apakah ruangan ini sedang aktif dipilih
 *  - onPilih: function callback untuk memilih ruangan ini ke form pengajuan
 * State:
 *  - tampilDetail: boolean (default false), untuk toggle buka/tutup rincian SOP Sarpras lokal
 */
export default function KartuRuang({ ruang, isTerpilih, onPilih }) {
  // State lokal untuk menampilkan rincian SOP & aturan sarpras
  const [tampilDetail, setTampilDetail] = useState(false);

  return (
    <article className={`kartu-ruangan ${isTerpilih ? "kartu-terpilih" : ""}`}>
      {/* Gambar Ilustrasi & Badge Status */}
      <div className="kartu-banner" style={{ backgroundColor: ruang.gambarColor || "#1e293b" }}>
        <span className="badge-kategori">{ruang.kategori}</span>
        <span className={`badge-status ${ruang.status === "Tersedia" ? "status-tersedia" : "status-terpakai"}`}>
          {ruang.status}
        </span>
      </div>

      <div className="kartu-bodi">
        <h3 className="kartu-judul">{ruang.nama}</h3>
        <p className="kartu-lokasi">📍 {ruang.lokasi} · Kapasitas {ruang.kapasitas} Orang</p>

        {/* Daftar Fasilitas */}
        <ul className="kartu-fasilitas-list" aria-label={`Fasilitas ${ruang.nama}`}>
          {ruang.fasilitas.map((fasilitas, idx) => (
            <li key={idx} className="badge-fasilitas">
              {fasilitas}
            </li>
          ))}
        </ul>

        {/* Accordion SOP (Dikontrol oleh state lokal tampilDetail) */}
        {tampilDetail && (
          <div className="kartu-detail-sop">
            <h4>SOP & Ketentuan Sarpras:</h4>
            <p>{ruang.sop}</p>
          </div>
        )}

        <div className="kartu-aksi">
          {/* Tombol Toggle State Lokal */}
          <button
            type="button"
            className="tombol-sop-toggle"
            onClick={() => setTampilDetail((prev) => !prev)}
            aria-expanded={tampilDetail}
          >
            {tampilDetail ? "Sembunyikan SOP ▲" : "Lihat SOP Sarpras ▼"}
          </button>

          {/* Tombol Pemilihan (Memanggil Props onPilih) */}
          <button
            type="button"
            className={`tombol-booking ${isTerpilih ? "tombol-terpilih" : ""}`}
            onClick={() => onPilih(ruang)}
            aria-label={`Pilih ${ruang.nama} untuk diajukan`}
          >
            {isTerpilih ? "✓ Ruangan Terpilih" : "Pilih Ruangan"}
          </button>
        </div>
      </div>
    </article>
  );
}
