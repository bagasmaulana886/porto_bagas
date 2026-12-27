// Seluruh isi demo dibuat khusus untuk portofolio. Angka di belakang L/P adalah usia.
const contohKeluarga = [
  'Budi Santoso:L42,Sari Utami:P39,Aulia Putri:P14,Fajar Dwi:L8',
  'Rina Wulandari:P36,Dimas Pratama:L37,Farah Aini:P6',
  'Agus Saputra:L48,Tuti Handayani:P47,Putra Arya:L21,Arini Putri:P16,Endang Sari:P71',
  'Ratna Dewi:P63,Bambang Widodo:L67',
  'Hendra Kurnia:L34,Laras Dewi:P31,Mira Sari:P4',
  'Lestari Wati:P45,Andri Setiawan:L46,Diah Pertiwi:P20',
  'Yusuf Abdullah:L50,Rini Hayati:P48,Fadil Akbar:L23,Nisa Anindya:P17',
  'Kusuma Sari:P29,Gilang Wicaksono:L33,Dito Kurnia:L3',
  'Rahmat Hidayat:L70,Lastri Mulyani:P65',
  'Ari Kuncoro:L39,Yuni Kartika:P40,Kevin Darma:L12,Alif Wijaya:L9',
  'Wati Susanti:P55,Danang Surya:L56,Citra Kirana:P22',
  'Dedi Irawan:L38,Nur Safitri:P37,Alika Putri:P11,Joko Suryadi:L68',
  'Nadia Zahra:P30,Rangga Wijaya:L34',
  'Bayu Prakoso:L47,Dewi Amalia:P44,Arif Mahendra:L18,Fina Melati:P15,Nina Permata:P7',
  'Fitri Wahyuni:P41,Arman Maulana:L43,Reza Fikri:L13',
  'Rudi Hartanto:L52,Kartika Wati:P50,Galih Purnama:L25',
  'Nurul Hidayah:P60,Sutrisno Adi:L66,Dian Ayu:P31',
  'Arif Nugraha:L35,Ayu Sasmita:P33,Raka Aditya:L6',
  'Yuli Lestari:P34,Aditya Prasetyo:L39,Anisa Zahra:P9'
].map((row, i) => ({
  id: i,
  kode: 'KK-' + String(i + 1).padStart(3, '0'),
  alamat: 'Jalan Melati No. ' + (i + 1),
  hunian: [2, 4, 7, 14, 18].includes(i) ? 'Kontrak' : 'Tetap',
  anggota: row.split(',').map(item => {
    const [nama, data] = item.split(':');
    return {nama, jk: data[0], umur: Number(data.slice(1))};
  })
}));

const contohSurat = [
  ['Domisili', 'Melengkapi syarat pendaftaran sekolah anak.'],
  ['Pengantar KK', 'Mengurus pembaruan kartu keluarga.'],
  ['Pengantar KTP', 'Mengurus penggantian KTP yang rusak.'],
  ['Keterangan Usaha', 'Melengkapi berkas izin usaha rumahan.']
];
const contohLaporan = [
  ['Lampu jalan padam', 'Simpang Jalan Melati', 'Lampu di tikungan sudah dua malam tidak menyala.'],
  ['Saluran air tersumbat', 'Depan taman warga', 'Daun dan ranting menghalangi aliran air saat hujan.'],
  ['Pagar taman longgar', 'Taman bermain', 'Dua bilah pagar di sebelah barat perlu dikencangkan.'],
  ['Jalan berlubang', 'Dekat pos ronda', 'Permukaan jalan berlubang dan sering tergenang air.']
];
const jadwal = [
  ['Senin', [0, 2, 4]], ['Selasa', [1, 5, 6]], ['Rabu', [7, 9, 10]],
  ['Kamis', [11, 12, 13]], ['Jumat', [14, 15, 17]],
  ['Sabtu', [2, 6, 11]], ['Minggu', [0, 9, 13]]
];
const agenda = [
  ['Minggu, 07.00 WIB', 'Kerja bakti di Jalan Melati', 'Kita berkumpul di pos ronda untuk membersihkan saluran air. Bawa sapu lidi dan sarung tangan.'],
  ['Rabu, 08.00 WIB', 'Posyandu balita dan lansia', 'Pelayanan di balai warga sampai pukul 11.00 WIB. Bawa buku kesehatan untuk pencatatan hasil pemeriksaan.'],
  ['Sabtu, 19.30 WIB', 'Pertemuan warga', 'Pengurus akan membahas laporan kas dan rencana perbaikan taman di balai warga.']
];
