/**
 * Pusat konten situs.
 * Semua fakta yang belum tersedia ditandai kurung siku, contoh: `[isi ...]`.
 * Ganti nilai placeholder di bawah ini dengan data asli perusahaan.
 */

export const NAV = [
  { path: '/', label: 'Beranda' },
  { path: '/tentang', label: 'Tentang Kami' },
  { path: '/layanan', label: 'Layanan' },
  { path: '/produk', label: 'Produk Aplikasi' },
  { path: '/portofolio', label: 'Portofolio' },
  { path: '/artikel', label: 'Artikel & Berita' },
  { path: '/karier', label: 'Karier' },
  { path: '/kontak', label: 'Kontak' },
]

export const company = {
  name: 'PT Sashafa Sinergi Intervisi',
  short: 'Sashafa Sinergi Intervisi',
  brandApp: 'BREN',
  tagline: 'Dari piksel, menjadi sistem.',
  headline: ['Dari piksel,', 'menjadi sistem.'],
  slogan: 'Banyak pandangan, satu sistem yang utuh.',
  intro:
    'Kami percaya hal besar tersusun dari bagian-bagian kecil yang saling terhubung. Inilah cerita dan cara kami bekerja.',
  about: [
    'PT Sashafa Sinergi Intervisi berdiri dari keyakinan sederhana: kemajuan terjadi ketika orang-orang dengan pandangan berbeda mau duduk bersama dan menyatukannya.',
    'Karena itu kami bekerja dengan tiga kebiasaan: mendengar lebih dulu, menimbang dari banyak sudut, lalu bergerak ke satu arah yang disepakati.',
  ],
  vision: 'Menjadi perusahaan yang mengubah banyak pandangan menjadi satu arah yang jelas.',
  missions: [
    { title: 'Mendengar', desc: 'Memahami kebutuhan dan sudut pandang mitra sebelum bertindak.' },
    { title: 'Menyatukan', desc: 'Mempertemukan keahlian dan gagasan menjadi rencana bersama.' },
    { title: 'Mewujudkan', desc: 'Menghasilkan karya yang terukur, tepat waktu, dan bertanggung jawab.' },
    { title: 'Bertumbuh', desc: 'Terus belajar dan berkembang bersama tim serta mitra.' },
  ],
}

export const stats = [
  { value: '[isi]', label: 'Proyek diselesaikan' },
  { value: '[isi]', label: 'Klien & mitra' },
  { value: '[isi]', label: 'Tahun pengalaman' },
  { value: '[isi]', label: 'Anggota tim' },
]

export const clients = ['[Klien 1]', '[Klien 2]', '[Klien 3]', '[Klien 4]', '[Klien 5]', '[Klien 6]']

export const values = [
  { title: 'Integritas', desc: 'Jujur dalam ucapan, konsisten dalam tindakan.', tone: 'k', filled: 1 },
  { title: 'Sinergi', desc: 'Kolaborasi lebih kuat daripada kerja sendiri.', tone: 'b', filled: 2 },
  { title: 'Wawasan', desc: 'Melihat dari banyak sudut sebelum memutuskan.', tone: 'c', filled: 4 },
  { title: 'Pertumbuhan', desc: 'Belajar, memperbaiki, dan berkembang bersama.', tone: 'v', filled: 6 },
]

export const journey = [
  { year: '20XX', title: 'Berdiri', desc: '[tulis cerita pendirian]', placeholder: true },
  { year: '20XX', title: 'Kemitraan pertama', desc: '[tulis proyek atau mitra pertama]', placeholder: true },
  { year: '20XX', title: 'Berkembang', desc: '[tulis pencapaian atau ekspansi]', placeholder: true },
  { year: '20XX', title: 'Hari ini', desc: '[tulis kondisi perusahaan saat ini]', placeholder: true },
]

export const logoMeanings = [
  {
    title: 'Pita yang menyatu',
    desc: 'Dua sisi pita bertemu membentuk huruf S. Itulah intervisi: dua pandangan menjadi satu bentuk.',
  },
  {
    title: 'Hitam menuju biru',
    desc: 'Gradasi dari gelap ke terang menggambarkan perjalanan dari gagasan yang belum jelas menuju arah yang terang.',
  },
  {
    title: 'Piksel yang bertebaran',
    desc: 'Setiap kotak kecil adalah ide, data, atau orang. Sinergi adalah kemampuan menyusunnya menjadi sistem yang utuh.',
  },
]

export const legal = [
  { label: 'Nama perusahaan', value: 'PT Sashafa Sinergi Intervisi' },
  { label: 'Bidang usaha', value: '[isi bidang usaha]' },
  { label: 'Tahun berdiri', value: '[isi tahun]' },
  { label: 'NIB', value: '[isi nomor NIB]' },
  { label: 'Akta pendirian', value: '[isi nomor & tanggal akta]' },
  { label: 'SK Kemenkumham', value: '[isi nomor SK]' },
  { label: 'NPWP', value: '[isi nomor NPWP]' },
  { label: 'Kantor pusat', value: '[isi kota]' },
]

export const team = [
  { initials: 'DU', name: '[Nama]', role: 'Direktur Utama' },
  { initials: 'DR', name: '[Nama]', role: 'Direktur' },
  { initials: 'KO', name: '[Nama]', role: 'Kepala Operasional' },
  { initials: 'KK', name: '[Nama]', role: 'Kepala Keuangan' },
]

export const org = {
  head: { role: 'Direktur Utama', name: '[Nama]' },
  middle: { role: 'Direktur', name: '[Nama]' },
  divisions: [
    { role: 'Kepala Operasional', name: '[Nama]' },
    { role: 'Kepala Keuangan', name: '[Nama]' },
  ],
}

export const services = [
  {
    slug: 'website-development',
    title: 'Website Development',
    desc: 'Membangun website yang cepat, mudah dikelola, dan siap tumbuh bersama bisnis Anda.',
    items: ['Website profil perusahaan', 'Landing page & kampanye', 'E-commerce', 'Portal berita & publikasi', 'Integrasi CMS'],
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    desc: 'Aplikasi Android dan iOS yang ringan, stabil, dan terhubung dengan sistem Anda.',
    items: ['Aplikasi Android & iOS', 'Progressive Web App', 'Integrasi API & notifikasi', 'Publikasi ke Play Store / App Store'],
  },
  {
    slug: 'sistem-informasi-erp',
    title: 'Sistem Informasi / ERP',
    desc: 'Merapikan proses bisnis ke dalam satu sistem terpadu yang mudah dipantau.',
    items: ['Keuangan, penjualan, inventori', 'HRIS & absensi', 'Dashboard manajemen', 'Integrasi antar modul'],
  },
  {
    slug: 'digitalisasi-sekolah-pesantren',
    title: 'Digitalisasi Sekolah & Pesantren',
    desc: 'Menghubungkan administrasi, akademik, dan orang tua dalam satu alur digital.',
    items: ['Sistem akademik & PPDB', 'Perpustakaan digital', 'Keuangan & SPP', 'Presensi digital', 'Monitoring orang tua'],
  },
  {
    slug: 'it-consulting',
    title: 'IT Consulting',
    desc: 'Membantu memilih arah teknologi yang tepat sebelum membangun apa pun.',
    items: ['Audit sistem & proses bisnis', 'Perencanaan arsitektur', 'Pendampingan digitalisasi', 'Manajemen proyek TI'],
  },
  {
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    desc: 'Menutup celah keamanan pada aplikasi, server, dan data perusahaan Anda.',
    items: ['Pengujian kerentanan', 'Pengerasan sistem & server', 'Manajemen hak akses', 'Kebijakan keamanan data'],
  },
  {
    slug: 'maintenance-support',
    title: 'Maintenance & Support',
    desc: 'Menjaga sistem tetap berjalan setelah diluncurkan, dengan dukungan yang responsif.',
    items: ['Pemantauan & pemeliharaan', 'Penanganan insiden', 'Pembaruan berkala', 'Dukungan pengguna'],
  },
]

/** Isi `status` dengan salah satu: Available | Beta | Development */
export const products = [
  {
    slug: 'id-editech',
    name: 'ID EDITECH',
    tagline: '[slogan aplikasi]',
    category: '[isi kategori]',
    status: '[isi status]',
    summary: '[ringkasan singkat aplikasi ID EDITECH]',
    benefits: ['[manfaat 1]', '[manfaat 2]', '[manfaat 3]'],
    features: ['[fitur 1]', '[fitur 2]', '[fitur 3]', '[fitur 4]'],
    users: ['[target pengguna 1]', '[target pengguna 2]'],
    tech: ['[teknologi 1]', '[teknologi 2]'],
    demo: '',
    login: '',
    docs: '',
  },
  {
    slug: 'santriq',
    name: 'SANTRIQ',
    tagline: '[slogan aplikasi]',
    category: '[isi kategori]',
    status: '[isi status]',
    summary: '[ringkasan singkat aplikasi SANTRIQ]',
    benefits: ['[manfaat 1]', '[manfaat 2]', '[manfaat 3]'],
    features: ['[fitur 1]', '[fitur 2]', '[fitur 3]', '[fitur 4]'],
    users: ['[target pengguna 1]', '[target pengguna 2]'],
    tech: ['[teknologi 1]', '[teknologi 2]'],
    demo: '',
    login: '',
    docs: '',
  },
  {
    slug: 'pustakin',
    name: 'PUSTAKIN',
    tagline: '[slogan aplikasi]',
    category: '[isi kategori]',
    status: '[isi status]',
    summary: '[ringkasan singkat aplikasi PUSTAKIN]',
    benefits: ['[manfaat 1]', '[manfaat 2]', '[manfaat 3]'],
    features: ['[fitur 1]', '[fitur 2]', '[fitur 3]', '[fitur 4]'],
    users: ['[target pengguna 1]', '[target pengguna 2]'],
    tech: ['[teknologi 1]', '[teknologi 2]'],
    demo: '',
    login: '',
    docs: '',
  },
]

export const projects = [
  {
    slug: 'proyek-1',
    title: '[Nama proyek 1]',
    client: '[Nama klien]',
    year: '[tahun]',
    category: '[kategori proyek]',
    summary: '[ringkasan singkat proyek]',
    problem: '[masalah yang dihadapi klien]',
    solution: '[solusi yang kami berikan]',
    result: '[hasil atau dampak setelah implementasi]',
    tech: ['[teknologi 1]', '[teknologi 2]', '[teknologi 3]'],
    shots: ['[screenshot 1]', '[screenshot 2]', '[screenshot 3]'],
    testimonial: { quote: '[kutipan testimoni klien]', name: '[Nama]', role: '[Jabatan, Perusahaan]' },
  },
  {
    slug: 'proyek-2',
    title: '[Nama proyek 2]',
    client: '[Nama klien]',
    year: '[tahun]',
    category: '[kategori proyek]',
    summary: '[ringkasan singkat proyek]',
    problem: '[masalah yang dihadapi klien]',
    solution: '[solusi yang kami berikan]',
    result: '[hasil atau dampak setelah implementasi]',
    tech: ['[teknologi 1]', '[teknologi 2]', '[teknologi 3]'],
    shots: ['[screenshot 1]', '[screenshot 2]', '[screenshot 3]'],
    testimonial: { quote: '[kutipan testimoni klien]', name: '[Nama]', role: '[Jabatan, Perusahaan]' },
  },
  {
    slug: 'proyek-3',
    title: '[Nama proyek 3]',
    client: '[Nama klien]',
    year: '[tahun]',
    category: '[kategori proyek]',
    summary: '[ringkasan singkat proyek]',
    problem: '[masalah yang dihadapi klien]',
    solution: '[solusi yang kami berikan]',
    result: '[hasil atau dampak setelah implementasi]',
    tech: ['[teknologi 1]', '[teknologi 2]', '[teknologi 3]'],
    shots: ['[screenshot 1]', '[screenshot 2]', '[screenshot 3]'],
    testimonial: { quote: '[kutipan testimoni klien]', name: '[Nama]', role: '[Jabatan, Perusahaan]' },
  },
]

export const articleCategories = ['Artikel Perusahaan', 'Informasi Teknologi', 'Berita Kegiatan', 'Pengumuman']

export const articles = [
  {
    slug: 'artikel-1',
    title: '[judul artikel 1]',
    category: 'Artikel Perusahaan',
    tags: ['[tag]', '[tag]'],
    date: '[tanggal]',
    excerpt: '[ringkasan singkat artikel]',
    body: ['[paragraf 1]', '[paragraf 2]', '[paragraf 3]'],
  },
  {
    slug: 'artikel-2',
    title: '[judul artikel 2]',
    category: 'Informasi Teknologi',
    tags: ['[tag]', '[tag]'],
    date: '[tanggal]',
    excerpt: '[ringkasan singkat artikel]',
    body: ['[paragraf 1]', '[paragraf 2]', '[paragraf 3]'],
  },
  {
    slug: 'artikel-3',
    title: '[judul artikel 3]',
    category: 'Berita Kegiatan',
    tags: ['[tag]', '[tag]'],
    date: '[tanggal]',
    excerpt: '[ringkasan singkat artikel]',
    body: ['[paragraf 1]', '[paragraf 2]', '[paragraf 3]'],
  },
  {
    slug: 'artikel-4',
    title: '[judul artikel 4]',
    category: 'Pengumuman',
    tags: ['[tag]', '[tag]'],
    date: '[tanggal]',
    excerpt: '[ringkasan singkat artikel]',
    body: ['[paragraf 1]', '[paragraf 2]', '[paragraf 3]'],
  },
]

export const careers = [
  {
    title: '[Nama posisi]',
    type: '[penuh waktu / kontrak / magang]',
    location: '[lokasi / remote]',
    desc: '[deskripsi singkat posisi dan kualifikasi]',
  },
  {
    title: '[Nama posisi]',
    type: '[penuh waktu / kontrak / magang]',
    location: '[lokasi / remote]',
    desc: '[deskripsi singkat posisi dan kualifikasi]',
  },
  {
    title: '[Nama posisi]',
    type: '[penuh waktu / kontrak / magang]',
    location: '[lokasi / remote]',
    desc: '[deskripsi singkat posisi dan kualifikasi]',
  },
]

export const contact = {
  address: '[isi alamat lengkap kantor]',
  email: '[info@domain.co.id]',
  phone: '[+62 ...]',
  whatsapp: '[62...]',
  hours: '[jam operasional]',
  social: [
    { label: 'LinkedIn', url: '' },
    { label: 'Instagram', url: '' },
    { label: 'YouTube', url: '' },
  ],
}

export const mapsQuery = 'PT Sashafa Sinergi Intervisi'

export function waLink(text: string) {
  return `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
}

export function mailLink(subject: string, body: string) {
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/** Judul tab per halaman. */
export function pageTitle(path: string) {
  const suffix = ` – ${company.name}`
  const fixed: Record<string, string> = {
    '/': `${company.name} – Profil Perusahaan`,
    '/tentang': `Tentang Kami${suffix}`,
    '/layanan': `Layanan${suffix}`,
    '/produk': `Produk Aplikasi ${company.brandApp}${suffix}`,
    '/portofolio': `Portofolio${suffix}`,
    '/artikel': `Artikel & Berita${suffix}`,
    '/karier': `Karier${suffix}`,
    '/kontak': `Kontak${suffix}`,
  }
  if (fixed[path]) return fixed[path]
  const parts = path.split('/').filter(Boolean)
  if (parts[0] === 'produk') {
    const item = products.find((p) => p.slug === parts[1])
    if (item) return `${item.name}${suffix}`
  }
  if (parts[0] === 'portofolio') {
    const item = projects.find((p) => p.slug === parts[1])
    if (item) return `${item.title}${suffix}`
  }
  if (parts[0] === 'artikel') {
    const item = articles.find((a) => a.slug === parts[1])
    if (item) return `${item.title}${suffix}`
  }
  return `Halaman tidak ditemukan${suffix}`
}
