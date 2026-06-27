export const mataKuliah = [
  { id: '1', nama: 'Pemrograman Mobile', kode: 'IF-401', sks: 3, dosen: 'Dr. Ahmad Fauzi' },
  { id: '2', nama: 'Basis Data Lanjut', kode: 'IF-312', sks: 3, dosen: 'Dr. Sari Dewi' },
  { id: '3', nama: 'Kecerdasan Buatan', kode: 'IF-405', sks: 3, dosen: 'Dr. Rizal Hakim' },
  { id: '4', nama: 'Jaringan Komputer', kode: 'IF-308', sks: 2, dosen: 'Dr. Putri Indah' },
  { id: '5', nama: 'Rekayasa Perangkat Lunak', kode: 'IF-402', sks: 3, dosen: 'Dr. Hendra Putra' },
];

export const pertemuan = [
  { id: 'p1', matkul: 'Pemrograman Mobile', ke: 1, topik: 'Pengenalan React Native', tanggal: '4 Sep 2025' },
  { id: 'p2', matkul: 'Basis Data Lanjut', ke: 1, topik: 'Review SQL Dasar', tanggal: '5 Sep 2025' },
  { id: 'p3', matkul: 'Kecerdasan Buatan', ke: 1, topik: 'Intro AI & Machine Learning', tanggal: '6 Sep 2025' },
  { id: 'p4', matkul: 'Pemrograman Mobile', ke: 2, topik: 'Komponen & Props', tanggal: '11 Sep 2025' },
  { id: 'p5', matkul: 'Basis Data Lanjut', ke: 2, topik: 'Normalisasi Database', tanggal: '12 Sep 2025' },
  { id: 'p6', matkul: 'Kecerdasan Buatan', ke: 2, topik: 'Algoritma Pencarian', tanggal: '13 Sep 2025' },
  { id: 'p7', matkul: 'Jaringan Komputer', ke: 1, topik: 'Model OSI & TCP/IP', tanggal: '16 Sep 2025' },
  { id: 'p8', matkul: 'Rekayasa Perangkat Lunak', ke: 1, topik: 'SDLC & Agile', tanggal: '17 Sep 2025' },
  { id: 'p9', matkul: 'Pemrograman Mobile', ke: 3, topik: 'State & useState Hook', tanggal: '18 Sep 2025' },
  { id: 'p10', matkul: 'Basis Data Lanjut', ke: 3, topik: 'Query Lanjutan & JOIN', tanggal: '19 Sep 2025' },
  { id: 'p11', matkul: 'Kecerdasan Buatan', ke: 3, topik: 'Logika Fuzzy', tanggal: '20 Sep 2025' },
  { id: 'p12', matkul: 'Jaringan Komputer', ke: 2, topik: 'Pengalamatan IP', tanggal: '23 Sep 2025' },
];

export const jadwalPerHari = [
  {
    hari: 'Senin',
    data: [
      { id: 's1', matkul: 'Pemrograman Mobile', ruangan: 'Ruang A201', jam: '08.00 – 10.30' },
      { id: 's2', matkul: 'Kecerdasan Buatan', ruangan: 'Ruang B102', jam: '13.00 – 15.30' },
    ],
  },
  {
    hari: 'Selasa',
    data: [
      { id: 's3', matkul: 'Basis Data Lanjut', ruangan: 'Ruang C301', jam: '09.00 – 11.30' },
      { id: 's4', matkul: 'Jaringan Komputer', ruangan: 'Lab Jaringan', jam: '13.00 – 14.40' },
    ],
  },
  {
    hari: 'Rabu',
    data: [
      { id: 's5', matkul: 'Rekayasa Perangkat Lunak', ruangan: 'Ruang A301', jam: '10.00 – 12.30' },
    ],
  },
];