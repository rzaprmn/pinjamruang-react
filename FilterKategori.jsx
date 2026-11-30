/**
 * KOMPONEN 1: FilterKategori
 * Tanggung Jawab: Menampilkan deretan tombol filter kategori ruangan.
 * Props:
 *  - daftarKategori: array string nama-nama kategori
 *  - kategoriAktif: string kategori yang sedang dipilih
 *  - onPilihKategori: function callback untuk mengubah kategori aktif di parent
 * State: Tidak ada (Stateless Component / Controlled via props)
 */
export default function FilterKategori({ daftarKategori, kategoriAktif, onPilihKategori }) {
  return (
    <nav className="filter-kategori-wadah" aria-label="Filter Kategori Ruangan">
      <span className="label-filter">Kategori:</span>
      <div className="filter-tombol-grup">
        {daftarKategori.map((kat) => {
          const isAktif = kat === kategoriAktif;
          return (
            <button
              key={kat}
              type="button"
              className={`tombol-filter ${isAktif ? "aktif" : ""}`}
              onClick={() => onPilihKategori(kat)}
              aria-pressed={isAktif}
            >
              {kat}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
