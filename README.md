# PinjamRuang ITTS — Implementasi Komponen React (Vite)
> **PT M9 — Praktikum Pemrograman Frontend (Modul 09)**  
> **Sub-CPMK:** CPMK082-2 — Mampu membangun antarmuka web interaktif menggunakan library UI modern (React).  
> **Institusi:** Institut Teknologi Telkom Surabaya (ITTS)  

---

## 📌 1. Deskripsi Proyek
Proyek ini mengimplementasikan **Layar 3 (Katalog & Filter Ketersediaan Ruangan)** dari rancangan wireframe Tugas 1 **PinjamRuang ITTS** ke dalam arsitektur berbasis komponen **React 19** menggunakan bundler **Vite**.

Aplikasi ini memudahkan organisasi mahasiswa (UKM, HIMA, BEM) untuk:
1. Memfilter ruangan berdasarkan kategori (Lab Komputer, Auditorium, Ruang Rapat).
2. Melakukan pencarian ruangan secara instan (*real-time search*).
3. Melihat spesifikasi, kapasitas, dan SOP sarpras secara modular.
4. Memilih ruangan yang ingin diajukan peminjamannya.

---

## 🌳 2. Pohon Komponen (*Component Tree*)

```text
<App /> (Root - Menyimpan state: kategori, ruangTerpilih, pencarian)
 ├── <header> (Branding & Identitas Modul)
 ├── <FilterKategori /> (Komponen 1: Props kategori, daftarKategori, onPilihKategori)
 ├── <DaftarRuangan /> (Komponen 2: Props daftarRuang, ruangTerpilih, onPilihRuang)
 │    └── <KartuRuang /> (Komponen 3: Props ruang, isTerpilih, onPilih; State lokal tampilDetail)
 └── <footer> (Hak Cipta Sarpras ITTS)
```

---

## 🧩 3. Penjelasan 3 Komponen Utama

### 1. `FilterKategori`
* **Props yang Diterima:**
  - `daftarKategori`: Array string nama kategori (`["Semua", "Lab Komputer", ...]`).
  - `kategoriAktif`: String kategori yang saat ini dipilih.
  - `onPilihKategori`: Function callback untuk mengubah kategori aktif di komponen induk.
* **State yang Dimiliki:**  
  *Tidak ada (Stateless / Controlled Component)*. State kategori sengaja diangkat ke komponen induk (`App.jsx`) dengan teknik *lifting state up* agar data filter dapat digunakan bersama oleh komponen daftar ruangan.

### 2. `DaftarRuangan`
* **Props yang Diterima:**
  - `daftarRuang`: Array objek ruangan hasil pemfilteran kategori dan pencarian.
  - `ruangTerpilih`: Objek ruangan yang sedang aktif dipilih (atau `null`).
  - `onPilihRuang`: Function callback untuk meneruskan aksi pemilihan ruangan.
* **State yang Dimiliki:**  
  *Tidak ada*. Komponen ini murni bertugas melakukan iterasi data menggunakan `array.map()` dan merender kumpulan `<KartuRuang />` dengan atribut `key={ruang.id}` yang unik dan stabil.

### 3. `KartuRuang`
* **Props yang Diterima:**
  - `ruang`: Objek detail ruangan (`id`, `nama`, `lokasi`, `kapasitas`, `fasilitas`, `sop`).
  - `isTerpilih`: Boolean penanda apakah kartu ini merupakan ruangan yang dipilih.
  - `onPilih`: Function callback saat tombol "Pilih Ruangan" diklik.
* **State yang Dimiliki:**  
  - `tampilDetail` (boolean, default `false`). Digunakan untuk mengontrol buka/tutup (*toggle*) informasi SOP Sarpras pada masing-masing kartu secara mandiri tanpa memicu re-render pada kartu lainnya.

---

## 🚀 4. Cara Menjalankan Proyek
1. Buka terminal di direktori proyek ini:
   ```bash
   cd pinjamruang-react
   ```
2. Pasang dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembang lokal:
   ```bash
   npm run dev
   ```
4. Buka tautan lokal di browser (biasanya `http://localhost:5173`).
