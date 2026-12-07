import KartuRuang from "./KartuRuang";

/**
 * KOMPONEN 2: DaftarRuangan
 * Tanggung Jawab: Merender kumpulan kartu ruangan menggunakan pola daftar iterasi map().
 * Props:
 *  - daftarRuang: array kumpulan objek ruangan hasil filter
 *  - ruangTerpilih: objek ruangan yang sedang aktif dipilih (atau null)
 *  - onPilihRuang: function callback untuk meneruskan aksi klik kartu ke parent
 * State: Tidak ada (Mengandalkan data dari props, key unik menggunakan ruang.id)
 */
export default function DaftarRuangan({ daftarRuang, ruangTerpilih, onPilihRuang }) {
  if (daftarRuang.length === 0) {
    return (
      <div className="daftar-kosong">
        <p>⚠️ Tidak ada ruangan yang sesuai dengan kriteria filter saat ini.</p>
      </div>
    );
  }

  return (
    <section className="grid-daftar-ruang" aria-label="Daftar Ruangan Kampus">
      {daftarRuang.map((ruang) => (
        <KartuRuang
          key={ruang.id}
          ruang={ruang}
          isTerpilih={ruangTerpilih?.id === ruang.id}
          onPilih={onPilihRuang}
        />
      ))}
    </section>
  );
}
