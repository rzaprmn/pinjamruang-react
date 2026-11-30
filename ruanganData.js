export const DAFTAR_RUANGAN = [
  {
    id: "lab-komputer-3",
    nama: "Lab Komputer 3",
    kategori: "Lab Komputer",
    lokasi: "Gedung B, Lantai 2",
    kapasitas: 40,
    status: "Tersedia",
    fasilitas: ["40 PC Core i7", "Proyektor Full HD", "AC Sentral", "LAN Gigabit"],
    sop: "Wajib didampingi asisten lab atau pengurus UKM resmi. Dilarang membawa makanan/minuman ke area meja PC.",
    gambarColor: "#0284c7"
  },
  {
    id: "auditorium-utama",
    nama: "Auditorium Utama ITTS",
    kategori: "Auditorium",
    lokasi: "Gedung Rektorat, Lantai 3",
    kapasitas: 250,
    status: "Tersedia",
    fasilitas: ["Sound System 5000W", "Videotron LED", "Panggung Seminar", "4 Mic Wireless"],
    sop: "Pengajuan minimal H-7. Wajib melampirkan surat perizinan BEM dan persetujuan bagian Sarpras ITTS.",
    gambarColor: "#4f46e5"
  },
  {
    id: "ruang-rapat-ormawa-1",
    nama: "Ruang Rapat Ormawa 1",
    kategori: "Ruang Rapat",
    lokasi: "Gedung Student Center, Lantai 1",
    kapasitas: 20,
    status: "Terpakai Pagi",
    fasilitas: ["Smart TV 65 Inch", "Meja Konferensi", "Whiteboard", "AC Split"],
    sop: "Dikhususkan untuk rapat koordinasi ormawa, sidang pleno, dan koordinasi internal kepanitiaan.",
    gambarColor: "#0d9488"
  },
  {
    id: "lab-iot-robotika",
    nama: "Lab IoT & Robotika",
    kategori: "Lab Komputer",
    lokasi: "Gedung B, Lantai 1",
    kapasitas: 25,
    status: "Tersedia",
    fasilitas: ["3D Printer", "Soldering Station", "Oscilloscope", "Workstation PC"],
    sop: "Penggunaan alat solder dan catu daya wajib diawasi oleh laboran atau PIC kegiatan.",
    gambarColor: "#ea580c"
  },
  {
    id: "hall-serbaguna",
    nama: "Hall Serbaguna ITTS",
    kategori: "Auditorium",
    lokasi: "Gedung SAC, Lantai 2",
    kapasitas: 120,
    status: "Tersedia",
    fasilitas: ["Panggung Portabel", "Kursi Lipat 100 Unit", "Sound System Standard", "Proyektor"],
    sop: "Harap merapikan kembali susunan kursi dan mematikan AC serta lampu setelah selesai kegiatan.",
    gambarColor: "#7c3aed"
  }
];

export const KATEGORI_LIST = ["Semua", "Lab Komputer", "Auditorium", "Ruang Rapat"];
