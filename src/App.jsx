import React, { useState, useEffect, useMemo } from 'react';
import {
  Megaphone,
  MessageSquareWarning,
  Wallet,
  LogOut,
  ShieldCheck,
  User,
  Trash2,
  Plus,
  Search,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowRight,
  RotateCcw,
  Users,
  UserPlus,
  Eye,
  Edit,
  Download,
  X,
  MapPin,
  Phone,
  Briefcase,
  Calendar,
  CreditCard,
  Home,
  Map,
  Settings,
  Navigation,
  Building2,
  ExternalLink,
  Save,
  Upload,
  Moon,
  Sun,
  Award,
  FileText,
  Printer,
  ClipboardCheck,
  TrendingUp,
  TrendingDown,
  BarChart3,
} from 'lucide-react';

// --- DATA AWAL CONTOH (SEED DATA) ---
const INITIAL_SETTINGS = {
  appName: 'Ruang Warga Connect',
  logoUrl: '',
  rwName: 'RW 09',
  kelurahan: 'Mawar Indah',
  kecamatan: 'Banjarsari',
  kota: 'Surakarta',
  ketuaRW: 'Bapak H. Hendra Wijaya',
  phoneRW: '0812-3456-7890',
  alamatBalai: 'Jl. Melati Raya No. 1, RW 09',
  iuranDefault: 50000,
  bankInfo: 'BCA 123-456-7890 a.n. Kas RW 09',
  maskNikForWarga: true,
  mapCenterLat: -7.5585,
  mapCenterLng: 110.8285,
};

const INITIAL_MAP_LOCATIONS = [
  {
    id: 'loc-1',
    name: 'Balai Pertemuan RW 09',
    category: 'Fasilitas Umum',
    rt: '01',
    lat: -7.5585,
    lng: 110.8285,
    description: 'Pusat kegiatan warga, posyandu, dan rapat bulanan pengurus.',
  },
  {
    id: 'loc-2',
    name: 'Pos Kamling Utama RT 01',
    category: 'Keamanan',
    rt: '01',
    lat: -7.5579,
    lng: 110.8278,
    description: 'Pos ronda malam dan titik kumpul keamanan lingkungan.',
  },
  {
    id: 'loc-3',
    name: 'Masjid Al-Ikhlas RW 09',
    category: 'Ibadah',
    rt: '02',
    lat: -7.5592,
    lng: 110.8291,
    description: 'Pusat kegiatan ibadah dan pengajian rutin warga.',
  },
];

const INITIAL_USERS = [
  {
    id: 'usr-admin',
    email: 'admin@rw09.com',
    password: 'password123',
    name: 'Admin RW 09',
    rt: '00',
    role: 'admin',
  },
  {
    id: 'usr-warga1',
    email: 'warga@rw09.com',
    password: 'password123',
    name: 'Budi Santoso',
    rt: '01',
    role: 'warga',
  },
];

const INITIAL_ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    title: 'Kerja Bakti Bersih Lingkungan RW 09',
    content:
      'Dimohon kehadiran seluruh warga pada hari Minggu pukul 07.00 WIB di balai RW untuk kegiatan kerja bakti membersihkan saluran air dan taman.',
    authorName: 'Admin RW 09',
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'ann-2',
    title: 'Jadwal Pembayaran Iuran Kas Bulan Desember',
    content:
      'Pembayaran iuran kas dan keamanan bulan Desember 2026 paling lambat tanggal 25 Desember melalui pengurus RT masing-masing.',
    authorName: 'Admin RW 09',
    createdAt: Date.now() - 86400000 * 5,
  },
];

const INITIAL_COMPLAINTS = [
  {
    id: 'cmp-1',
    title: 'Lampu Jalan Gang Melati Mati',
    description:
      'Lampu penerangan jalan di depan rumah No. 12 RT 01 mati sejak 3 hari lalu sehingga cukup gelap saat malam.',
    rt: '01',
    reporterName: 'Budi Santoso',
    reporterId: 'usr-warga1',
    status: 'diproses',
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'cmp-2',
    title: 'Saluran Air Tersumbat di Blok B',
    description:
      'Air meluap sedikit saat hujan deras di sekitar pertigaan Blok B RT 02.',
    rt: '02',
    reporterName: 'Agus Pratama',
    reporterId: 'usr-warga2',
    status: 'menunggu',
    createdAt: Date.now() - 86400000 * 1,
  },
];

const INITIAL_SETORAN = [
  {
    id: 'set-1',
    rt: '01',
    namaPenyetor: 'Bapak Hendra (Ketua RT 01)',
    nominal: 1500000,
    periode: 'Desember 2026',
    keterangan: 'Iuran Kas & Sampah (30 KK)',
    createdAt: Date.now() - 86400000 * 4,
  },
  {
    id: 'set-2',
    rt: '02',
    namaPenyetor: 'Ibu Rina (Bendahara RT 02)',
    nominal: 1250000,
    periode: 'Desember 2026',
    keterangan: 'Iuran Kas Bulanan (25 KK)',
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'set-3',
    rt: '03',
    namaPenyetor: 'Bapak Slamet (Ketua RT 03)',
    nominal: 1750000,
    periode: 'Desember 2026',
    keterangan: 'Iuran Kas & Keamanan Ronda',
    createdAt: Date.now() - 86400000 * 1,
  },
];

const INITIAL_CITIZENS = [
  {
    id: 'wrg-1',
    nik: '3372011205850001',
    noKK: '3372010506100021',
    nama: 'Budi Santoso',
    jenisKelamin: 'Laki-laki',
    tempatLahir: 'Surakarta',
    tanggalLahir: '1985-05-12',
    agama: 'Islam',
    statusPerkawinan: 'Kawin',
    pekerjaan: 'Karyawan Swasta',
    hubunganKeluarga: 'Kepala Keluarga',
    noTelepon: '081234567890',
    kampung: 'Kampung Mawar Indah',
    alamat: 'Jl. Melati No. 12',
    rt: '01',
    rw: '09',
    statusKependudukan: 'Tetap',
    createdAt: Date.now() - 86400000 * 10,
  },
  {
    id: 'wrg-2',
    nik: '3372015508880002',
    noKK: '3372010506100021',
    nama: 'Siti Aminah',
    jenisKelamin: 'Perempuan',
    tempatLahir: 'Klaten',
    tanggalLahir: '1988-08-15',
    agama: 'Islam',
    statusPerkawinan: 'Kawin',
    pekerjaan: 'Wiraswasta',
    hubunganKeluarga: 'Istri',
    noTelepon: '081298765432',
    kampung: 'Kampung Mawar Indah',
    alamat: 'Jl. Melati No. 12',
    rt: '01',
    rw: '09',
    statusKependudukan: 'Tetap',
    createdAt: Date.now() - 86400000 * 9,
  },
  {
    id: 'wrg-3',
    nik: '3372022003900003',
    noKK: '3372021102150045',
    nama: 'Agus Pratama',
    jenisKelamin: 'Laki-laki',
    tempatLahir: 'Boyolali',
    tanggalLahir: '1990-03-20',
    agama: 'Kristen',
    statusPerkawinan: 'Kawin',
    pekerjaan: 'Guru',
    hubunganKeluarga: 'Kepala Keluarga',
    noTelepon: '085612345678',
    kampung: 'Kampung Anggrek Blok B',
    alamat: 'Gang Anggrek II No. 5',
    rt: '02',
    rw: '09',
    statusKependudukan: 'Kontrak',
    createdAt: Date.now() - 86400000 * 7,
  },
  {
    id: 'wrg-4',
    nik: '3372031011780004',
    noKK: '3372030908050012',
    nama: 'Slamet Raharjo',
    jenisKelamin: 'Laki-laki',
    tempatLahir: 'Sukoharjo',
    tanggalLahir: '1978-11-10',
    agama: 'Islam',
    statusPerkawinan: 'Kawin',
    pekerjaan: 'Pedagang',
    hubunganKeluarga: 'Kepala Keluarga',
    noTelepon: '081345678901',
    kampung: 'Dusun Kenanga',
    alamat: 'Jl. Kenanga Raya No. 28',
    rt: '03',
    rw: '09',
    statusKependudukan: 'Tetap',
    createdAt: Date.now() - 86400000 * 5,
  },
  {
    id: 'wrg-5',
    nik: '3372016204990005',
    noKK: '3372011809230077',
    nama: 'Dewi Lestari',
    jenisKelamin: 'Perempuan',
    tempatLahir: 'Yogyakarta',
    tanggalLahir: '1999-04-22',
    agama: 'Katolik',
    statusPerkawinan: 'Belum Kawin',
    pekerjaan: 'Desainer Grafis',
    hubunganKeluarga: 'Kepala Keluarga',
    noTelepon: '087811223344',
    kampung: 'Kampung Mawar Indah',
    alamat: 'Kos Putra/Putri Melati No. 4',
    rt: '01',
    rw: '09',
    statusKependudukan: 'Pendatang',
    createdAt: Date.now() - 86400000 * 2,
  },
];

const INITIAL_RONDA = [
  {
    id: 'rnd-1',
    hari: 'Senin',
    rt: '01',
    pos: 'Pos Kamling Utama RT 01',
    koordinator: 'Budi Santoso',
    anggota: 'Ahmad Fauzi, Joko Susilo, Dedi Kurniawan',
    jam: '22:00 - 04:00 WIB',
  },
  {
    id: 'rnd-2',
    hari: 'Selasa',
    rt: '02',
    pos: 'Pos Ronda Blok B RT 02',
    koordinator: 'Agus Pratama',
    anggota: 'Rizaldy, Eko Saputra, Bambang Tri',
    jam: '22:00 - 04:00 WIB',
  },
  {
    id: 'rnd-3',
    hari: 'Rabu',
    rt: '03',
    pos: 'Pos Kamling Kenanga RT 03',
    koordinator: 'Slamet Raharjo',
    anggota: 'Yanto, Wahyu Hidayat, Rudi Hartono',
    jam: '22:00 - 04:00 WIB',
  },
  {
    id: 'rnd-4',
    hari: 'Sabtu',
    rt: '01',
    pos: 'Pos Kamling Utama RT 01',
    koordinator: 'Hendra Gunawan',
    anggota: 'Taufik, Ardiansyah, Fajar Nugroho',
    jam: '22:00 - 04:00 WIB',
  },
];

const INITIAL_PENGURUS = [
  {
    id: 'pgr-1',
    nama: 'Bapak H. Hendra Wijaya',
    jabatan: 'Ketua RW 09',
    tingkat: 'RW',
    wilayah: 'RW 09',
    noTelepon: '081234567890',
    periode: '2024 - 2027',
  },
  {
    id: 'pgr-2',
    nama: 'Ibu Sri Wahyuni',
    jabatan: 'Sekretaris RW',
    tingkat: 'RW',
    wilayah: 'RW 09',
    noTelepon: '081298765431',
    periode: '2024 - 2027',
  },
  {
    id: 'pgr-3',
    nama: 'Bapak Drs. Sutrisno',
    jabatan: 'Bendahara RW',
    tingkat: 'RW',
    wilayah: 'RW 09',
    noTelepon: '081345678910',
    periode: '2024 - 2027',
  },
  {
    id: 'pgr-4',
    nama: 'Bapak Hendra Gunawan',
    jabatan: 'Ketua RT 01',
    tingkat: 'RT',
    wilayah: 'RT 01',
    noTelepon: '085612345671',
    periode: '2024 - 2027',
  },
  {
    id: 'pgr-5',
    nama: 'Ibu Rina Kartika',
    jabatan: 'Bendahara RT 02',
    tingkat: 'RT',
    wilayah: 'RT 02',
    noTelepon: '087811223355',
    periode: '2024 - 2027',
  },
  {
    id: 'pgr-6',
    nama: 'Bapak Slamet Raharjo',
    jabatan: 'Ketua RT 03',
    tingkat: 'RT',
    wilayah: 'RT 03',
    noTelepon: '081345678901',
    periode: '2024 - 2027',
  },
];

const INITIAL_SURAT = [
  {
    id: 'srt-1',
    nomorSurat: '001/RW09/XII/2026',
    nama: 'Budi Santoso',
    nik: '3372011205850001',
    tempatTglLahir: 'Surakarta, 12 Mei 1985',
    jenisKelamin: 'Laki-laki',
    alamat: 'Jl. Melati No. 12, RT 01 / RW 09',
    keperluan: 'Pengurusan Perpanjangan KTP',
    rt: '01',
    status: 'disetujui',
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'srt-2',
    nomorSurat: '002/RW09/XII/2026',
    nama: 'Dewi Lestari',
    nik: '3372016204990005',
    tempatTglLahir: 'Yogyakarta, 22 April 1999',
    jenisKelamin: 'Perempuan',
    alamat: 'Kos Melati No. 4, RT 01 / RW 09',
    keperluan: 'Surat Keterangan Domisili',
    rt: '01',
    status: 'menunggu',
    createdAt: Date.now() - 86400000 * 1,
  },
];

const INITIAL_ABSENSI_RONDA = [
  {
    id: 'abs-1',
    tanggal: '2026-12-14',
    hari: 'Senin',
    rt: '01',
    pos: 'Pos Kamling Utama RT 01',
    nama: 'Budi Santoso',
    status: 'Hadir',
    catatan: 'Situasi aman terkendali',
  },
  {
    id: 'abs-2',
    tanggal: '2026-12-14',
    hari: 'Senin',
    rt: '01',
    pos: 'Pos Kamling Utama RT 01',
    nama: 'Ahmad Fauzi',
    status: 'Hadir',
    catatan: 'Patroli blok A & B',
  },
  {
    id: 'abs-3',
    tanggal: '2026-12-15',
    hari: 'Selasa',
    rt: '02',
    pos: 'Pos Ronda Blok B RT 02',
    nama: 'Agus Pratama',
    status: 'Izin',
    catatan: 'Ada acara keluarga',
  },
];

const INITIAL_KEUANGAN = [
  {
    id: 'keu-1',
    tanggal: '2026-10-05',
    bulan: 'Okt 2026',
    jenis: 'masuk',
    kategori: 'Iuran Kas RT',
    keterangan: 'Setoran kolektif RT 01, 02, 03',
    nominal: 4200000,
  },
  {
    id: 'keu-2',
    tanggal: '2026-10-18',
    bulan: 'Okt 2026',
    jenis: 'keluar',
    kategori: 'Kebersihan & Sampah',
    keterangan: 'Honor petugas kebersihan Oktober',
    nominal: 1500000,
  },
  {
    id: 'keu-3',
    tanggal: '2026-11-06',
    bulan: 'Nov 2026',
    jenis: 'masuk',
    kategori: 'Iuran Kas RT',
    keterangan: 'Setoran kolektif RT 01, 02, 03',
    nominal: 4350000,
  },
  {
    id: 'keu-4',
    tanggal: '2026-11-20',
    bulan: 'Nov 2026',
    jenis: 'keluar',
    kategori: 'Perbaikan Fasilitas',
    keterangan: 'Ganti lampu jalan Gang Melati & cat pos ronda',
    nominal: 2100000,
  },
  {
    id: 'keu-5',
    tanggal: '2026-12-08',
    bulan: 'Des 2026',
    jenis: 'masuk',
    kategori: 'Iuran Kas RT',
    keterangan: 'Setoran kas & keamanan Desember',
    nominal: 4500000,
  },
  {
    id: 'keu-6',
    tanggal: '2026-12-12',
    bulan: 'Des 2026',
    jenis: 'keluar',
    kategori: 'Kegiatan Warga',
    keterangan: 'Konsumsi kerja bakti & perlengkapan kebersihan',
    nominal: 1250000,
  },
];

// --- HELPER STORAGE & FORMAT ---
function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

const formatRupiah = (angka) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka);

const formatTanggal = (timestamp) =>
  new Date(timestamp).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

const maskNumber = (num) => {
  if (!num || num.length < 10) return num || '-';
  return `${num.slice(0, 6)}******${num.slice(-4)}`;
};

// --- KOMPONEN LOGO APLIKASI (SVG DEFAULT / CUSTOM UPLOAD) ---
function AppLogo({ logoUrl, size = 'md' }) {
  const sizeMap = {
    sm: 'w-8 h-8 rounded-lg',
    md: 'w-10 h-10 rounded-xl',
    lg: 'w-14 h-14 rounded-2xl',
  };
  const cls = sizeMap[size] || sizeMap.md;

  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt="Logo Aplikasi"
        className={`${cls} object-cover shrink-0 shadow-sm border border-slate-200 bg-white`}
      />
    );
  }

  return (
    <div
      className={`${cls} bg-gradient-to-br from-emerald-500 to-emerald-700 text-white flex items-center justify-center shrink-0 shadow-sm`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={size === 'lg' ? 'w-8 h-8' : size === 'sm' ? 'w-5 h-5' : 'w-6 h-6'}
      >
        <path d="M3 10.5L12 3l9 7.5" />
        <path d="M5 9.5V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
        <circle cx="9.5" cy="14" r="1.4" />
        <circle cx="14.5" cy="14" r="1.4" />
        <path d="M7.5 18a2.5 2.5 0 0 1 4 0" />
        <path d="M12.5 18a2.5 2.5 0 0 1 4 0" />
      </svg>
    </div>
  );
}

// --- KOMPONEN UTAMA ---
export default function App() {
  const [users, setUsers] = useState(() => loadStorage('rw_v2_users', INITIAL_USERS));
  const [currentUser, setCurrentUser] = useState(() => loadStorage('rw_v2_current_user', null));
  const [activeTab, setActiveTab] = useState('pengumuman');
  const [theme, setTheme] = useState(() => loadStorage('rw_v2_theme', 'light'));

  const [announcements, setAnnouncements] = useState(() =>
    loadStorage('rw_v2_announcements', INITIAL_ANNOUNCEMENTS)
  );
  const [complaints, setComplaints] = useState(() =>
    loadStorage('rw_v2_complaints', INITIAL_COMPLAINTS)
  );
  const [setoranList, setSetoranList] = useState(() =>
    loadStorage('rw_v2_setoran', INITIAL_SETORAN)
  );
  const [citizens, setCitizens] = useState(() =>
    loadStorage('rw_v2_citizens', INITIAL_CITIZENS)
  );
  const [settings, setSettings] = useState(() =>
    loadStorage('rw_v2_settings', INITIAL_SETTINGS)
  );
  const [mapLocations, setMapLocations] = useState(() =>
    loadStorage('rw_v2_map_locations', INITIAL_MAP_LOCATIONS)
  );
  const [rondaList, setRondaList] = useState(() =>
    loadStorage('rw_v2_ronda', INITIAL_RONDA)
  );
  const [pengurusList, setPengurusList] = useState(() =>
    loadStorage('rw_v2_pengurus', INITIAL_PENGURUS)
  );
  const [suratList, setSuratList] = useState(() =>
    loadStorage('rw_v2_surat', INITIAL_SURAT)
  );
  const [absensiRonda, setAbsensiRonda] = useState(() =>
    loadStorage('rw_v2_absensi_ronda', INITIAL_ABSENSI_RONDA)
  );
  const [keuanganList, setKeuanganList] = useState(() =>
    loadStorage('rw_v2_keuangan', INITIAL_KEUANGAN)
  );

  // Simpan otomatis ke localStorage
  useEffect(() => {
    localStorage.setItem('rw_v2_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('rw_v2_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('rw_v2_announcements', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('rw_v2_complaints', JSON.stringify(complaints));
  }, [complaints]);

  useEffect(() => {
    localStorage.setItem('rw_v2_setoran', JSON.stringify(setoranList));
  }, [setoranList]);

  useEffect(() => {
    localStorage.setItem('rw_v2_citizens', JSON.stringify(citizens));
  }, [citizens]);

  useEffect(() => {
    localStorage.setItem('rw_v2_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('rw_v2_map_locations', JSON.stringify(mapLocations));
  }, [mapLocations]);

  useEffect(() => {
    localStorage.setItem('rw_v2_ronda', JSON.stringify(rondaList));
  }, [rondaList]);

  useEffect(() => {
    localStorage.setItem('rw_v2_pengurus', JSON.stringify(pengurusList));
  }, [pengurusList]);

  useEffect(() => {
    localStorage.setItem('rw_v2_surat', JSON.stringify(suratList));
  }, [suratList]);

  useEffect(() => {
    localStorage.setItem('rw_v2_absensi_ronda', JSON.stringify(absensiRonda));
  }, [absensiRonda]);

  useEffect(() => {
    localStorage.setItem('rw_v2_keuangan', JSON.stringify(keuanganList));
  }, [keuanganList]);

  useEffect(() => {
    localStorage.setItem('rw_v2_theme', JSON.stringify(theme));
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  // --- AUTH HANDLERS ---
  const handleLogin = (email, password) => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      return { ok: false, error: 'Email atau password salah.' };
    }
    setCurrentUser(found);
    setActiveTab('pengumuman');
    return { ok: true };
  };

  const handleRegister = ({ name, email, password, rt }) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { ok: false, error: 'Email sudah terdaftar.' };
    }
    const newUser = {
      id: `usr-${Date.now()}`,
      name,
      email,
      password,
      rt: rt.padStart(2, '0'),
      role: 'warga',
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    setActiveTab('pengumuman');
    return { ok: true };
  };

  const handleResetDemo = () => {
    setUsers(INITIAL_USERS);
    setAnnouncements(INITIAL_ANNOUNCEMENTS);
    setComplaints(INITIAL_COMPLAINTS);
    setSetoranList(INITIAL_SETORAN);
    setCitizens(INITIAL_CITIZENS);
    setSettings(INITIAL_SETTINGS);
    setMapLocations(INITIAL_MAP_LOCATIONS);
    setRondaList(INITIAL_RONDA);
    setPengurusList(INITIAL_PENGURUS);
    setSuratList(INITIAL_SURAT);
    setAbsensiRonda(INITIAL_ABSENSI_RONDA);
    setKeuanganList(INITIAL_KEUANGAN);
  };

  if (!currentUser) {
    return (
      <LoginView
        settings={settings}
        onLogin={handleLogin}
        onRegister={handleRegister}
        onDemoLogin={(role) => {
          const target = users.find((u) => u.role === role) || INITIAL_USERS[0];
          setCurrentUser(target);
          setActiveTab('pengumuman');
        }}
      />
    );
  }

  const navItems = [
    { id: 'pengumuman', label: 'Pengumuman', icon: Megaphone, count: announcements.length },
    {
      id: 'pengaduan',
      label: 'Pengaduan',
      icon: MessageSquareWarning,
      count: complaints.filter((c) => c.status !== 'selesai').length,
    },
    { id: 'setoran', label: 'Setoran RT', icon: Wallet, count: setoranList.length },
    { id: 'keuangan', label: 'Laporan Kas', icon: BarChart3, count: keuanganList.length },
    { id: 'surat', label: 'Surat Pengantar', icon: FileText, count: suratList.length },
    { id: 'warga', label: 'Data Warga', icon: Users, count: citizens.length },
    { id: 'ronda', label: 'Jadwal & Absen', icon: ClipboardCheck, count: rondaList.length },
    { id: 'pengurus', label: 'Pengurus RW/RT', icon: Award, count: pengurusList.length },
    { id: 'peta', label: 'Peta RW', icon: Map, count: mapLocations.length },
    { id: 'pengaturan', label: 'Pengaturan', icon: Settings, count: null },
  ];

  return (
    <div
      className={`min-h-screen flex flex-col md:flex-row transition-colors duration-200 ${
        theme === 'dark'
          ? 'bg-slate-950 text-slate-100'
          : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Sidebar Desktop */}
      <aside
        className={`hidden md:flex md:w-64 border-r flex-col justify-between p-4 sticky top-0 h-screen transition-colors ${
          theme === 'dark'
            ? 'bg-slate-900 border-slate-800 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 px-2 py-3 mb-4">
            <div className="flex items-center gap-3 overflow-hidden">
              <AppLogo logoUrl={settings.logoUrl} size="md" />
              <div className="overflow-hidden">
                <h1 className="font-bold leading-tight truncate">{settings.appName}</h1>
              </div>
            </div>
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-xl transition-colors shrink-0 ${
                theme === 'dark'
                  ? 'bg-slate-800 text-amber-400 hover:bg-slate-700'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
              title={theme === 'dark' ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          <nav className="space-y-1">
            {navItems.map(({ id, label, icon: Icon, count }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    {label}
                  </span>
                  {count !== null && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                        active ? 'bg-emerald-200/70 text-emerald-800' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 pt-4 border-t border-slate-200">
          <div className="flex items-center gap-2.5 px-2 py-1.5">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center ${
                currentUser.role === 'admin'
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {currentUser.role === 'admin' ? (
                <ShieldCheck className="w-5 h-5" />
              ) : (
                <User className="w-5 h-5" />
              )}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate">{currentUser.name}</p>
              <p className="text-xs text-slate-500 uppercase">
                {currentUser.role} {currentUser.role === 'warga' ? `• RT ${currentUser.rt}` : ''}
              </p>
            </div>
          </div>

          <button
            onClick={handleResetDemo}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            title="Kembalikan data contoh awal"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Data Demo
          </button>

          <button
            onClick={() => setCurrentUser(null)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-colors"
          >
            <LogOut className="w-4 h-4" /> Keluar
          </button>
        </div>
      </aside>

      {/* Topbar Mobile */}
      <header
        className={`md:hidden border-b px-4 py-3 flex items-center justify-between sticky top-0 z-30 transition-colors ${
          theme === 'dark'
            ? 'bg-slate-900 border-slate-800 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <AppLogo logoUrl={settings.logoUrl} size="sm" />
          <div>
            <p className="font-bold text-sm leading-tight">{settings.appName}</p>
            <p className="text-[11px] text-slate-500 uppercase">
              {currentUser.role} • {currentUser.name}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-colors ${
              theme === 'dark'
                ? 'bg-slate-800 text-amber-400'
                : 'bg-slate-100 text-slate-600'
            }`}
            title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setCurrentUser(null)}
            className="p-2 text-red-600 bg-red-50 rounded-lg"
            title="Keluar"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8">
        <div className="max-w-5xl mx-auto">
          {activeTab === 'pengumuman' && (
            <AnnouncementsView
              user={currentUser}
              items={announcements}
              onAdd={(item) => setAnnouncements((prev) => [item, ...prev])}
              onDelete={(id) => setAnnouncements((prev) => prev.filter((a) => a.id !== id))}
            />
          )}

          {activeTab === 'pengaduan' && (
            <ComplaintsView
              user={currentUser}
              items={complaints}
              onAdd={(item) => setComplaints((prev) => [item, ...prev])}
              onUpdateStatus={(id, status) =>
                setComplaints((prev) =>
                  prev.map((c) => (c.id === id ? { ...c, status } : c))
                )
              }
              onDelete={(id) => setComplaints((prev) => prev.filter((c) => c.id !== id))}
            />
          )}

          {activeTab === 'setoran' && (
            <SetoranRTView
              user={currentUser}
              items={setoranList}
              onAdd={(item) => setSetoranList((prev) => [item, ...prev])}
              onDelete={(id) => setSetoranList((prev) => prev.filter((s) => s.id !== id))}
            />
          )}

          {activeTab === 'keuangan' && (
            <KeuanganView
              user={currentUser}
              items={keuanganList}
              settings={settings}
              onAdd={(item) => setKeuanganList((prev) => [item, ...prev])}
              onDelete={(id) => setKeuanganList((prev) => prev.filter((k) => k.id !== id))}
            />
          )}

          {activeTab === 'surat' && (
            <SuratPengantarView
              user={currentUser}
              items={suratList}
              settings={settings}
              pengurusList={pengurusList}
              onAdd={(item) => setSuratList((prev) => [item, ...prev])}
              onUpdateStatus={(id, status) =>
                setSuratList((prev) =>
                  prev.map((s) => (s.id === id ? { ...s, status } : s))
                )
              }
              onDelete={(id) => setSuratList((prev) => prev.filter((s) => s.id !== id))}
            />
          )}

          {activeTab === 'warga' && (
            <DataWargaView
              user={currentUser}
              items={citizens}
              settings={settings}
              onAdd={(item) => setCitizens((prev) => [item, ...prev])}
              onUpdate={(updated) =>
                setCitizens((prev) => prev.map((c) => (c.id === updated.id ? updated : c)))
              }
              onDelete={(id) => setCitizens((prev) => prev.filter((c) => c.id !== id))}
            />
          )}

          {activeTab === 'ronda' && (
            <JadwalRondaView
              user={currentUser}
              items={rondaList}
              absensi={absensiRonda}
              onAdd={(item) => setRondaList((prev) => [item, ...prev])}
              onDelete={(id) => setRondaList((prev) => prev.filter((r) => r.id !== id))}
              onAddAbsensi={(abs) => setAbsensiRonda((prev) => [abs, ...prev])}
              onDeleteAbsensi={(id) => setAbsensiRonda((prev) => prev.filter((a) => a.id !== id))}
            />
          )}

          {activeTab === 'pengurus' && (
            <PengurusView
              user={currentUser}
              settings={settings}
              items={pengurusList}
              onAdd={(item) => setPengurusList((prev) => [...prev, item])}
              onDelete={(id) => setPengurusList((prev) => prev.filter((p) => p.id !== id))}
            />
          )}

          {activeTab === 'peta' && (
            <MapView
              user={currentUser}
              settings={settings}
              locations={mapLocations}
              onAdd={(loc) => setMapLocations((prev) => [loc, ...prev])}
              onDelete={(id) => setMapLocations((prev) => prev.filter((l) => l.id !== id))}
            />
          )}

          {activeTab === 'pengaturan' && (
            <SettingsView
              user={currentUser}
              settings={settings}
              theme={theme}
              onToggleTheme={toggleTheme}
              onSave={(newSettings) => setSettings(newSettings)}
              onExportBackup={() => {
                const payload = {
                  settings,
                  announcements,
                  complaints,
                  setoranList,
                  citizens,
                  rondaList,
                  pengurusList,
                  mapLocations,
                  exportedAt: new Date().toISOString(),
                };
                const blob = new Blob([JSON.stringify(payload, null, 2)], {
                  type: 'application/json',
                });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `backup_ruang_warga_${new Date().toISOString().slice(0, 10)}.json`;
                a.click();
                URL.revokeObjectURL(url);
              }}
              onImportBackup={(data) => {
                if (data.settings) setSettings(data.settings);
                if (Array.isArray(data.announcements)) setAnnouncements(data.announcements);
                if (Array.isArray(data.complaints)) setComplaints(data.complaints);
                if (Array.isArray(data.setoranList)) setSetoranList(data.setoranList);
                if (Array.isArray(data.citizens)) setCitizens(data.citizens);
                if (Array.isArray(data.rondaList)) setRondaList(data.rondaList);
                if (Array.isArray(data.pengurusList)) setPengurusList(data.pengurusList);
                if (Array.isArray(data.mapLocations)) setMapLocations(data.mapLocations);
              }}
            />
          )}
        </div>
      </main>

      {/* Bottom Navigation Mobile */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 flex overflow-x-auto z-30">
        {navItems.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex-1 min-w-[72px] flex flex-col items-center justify-center py-2.5 px-1 gap-1 text-[10px] font-medium ${
                active ? 'text-emerald-700' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

// --- HALAMAN LOGIN & DAFTAR ---
function LoginView({ settings, onLogin, onRegister, onDemoLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [rt, setRt] = useState('01');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (isRegister) {
      const res = onRegister({ name, email, password, rt });
      if (!res.ok) setError(res.error);
    } else {
      const res = onLogin(email, password);
      if (!res.ok) setError(res.error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200/80 p-6 sm:p-8">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <AppLogo logoUrl={settings?.logoUrl} size="lg" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            {settings?.appName || 'Ruang Warga Connect'}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {isRegister
              ? 'Daftar Akun Warga Baru'
              : `Sistem Informasi Warga ${settings?.rwName || 'RW 09'}`}
          </p>
        </div>

        {/* Tombol Cepat Demo */}
        {!isRegister && (
          <div className="mb-5 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200/70">
            <p className="text-xs font-semibold text-emerald-800 mb-2">
              Mode Preview Cepat (Tanpa Ketik):
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onDemoLogin('admin')}
                className="flex items-center justify-center gap-1.5 py-2 px-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-semibold transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Demo Admin
              </button>
              <button
                type="button"
                onClick={() => onDemoLogin('warga')}
                className="flex items-center justify-center gap-1.5 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition-colors"
              >
                <User className="w-3.5 h-3.5" />
                Demo Warga
              </button>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {isRegister && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Lengkap
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Siti Aminah"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nomor RT
                </label>
                <input
                  required
                  value={rt}
                  onChange={(e) => setRt(e.target.value)}
                  placeholder="01"
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@rw09.com"
              className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors mt-2"
          >
            {isRegister ? 'Daftar Sekarang' : 'Masuk dengan Email'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <button
          type="button"
          onClick={() => {
            setIsRegister(!isRegister);
            setError('');
          }}
          className="w-full mt-4 text-xs font-medium text-emerald-700 hover:underline"
        >
          {isRegister ? 'Sudah punya akun? Masuk di sini' : 'Belum punya akun warga? Daftar baru'}
        </button>
      </div>
    </div>
  );
}

// --- HALAMAN PENGUMUMAN ---
function AnnouncementsView({ user, items, onAdd, onDelete }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onAdd({
      id: `ann-${Date.now()}`,
      title: title.trim(),
      content: content.trim(),
      authorName: user.name,
      createdAt: Date.now(),
    });
    setTitle('');
    setContent('');
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Pengumuman Warga</h2>
          <p className="text-sm text-slate-500 mt-1">Informasi resmi terbaru dari pengurus RW 09.</p>
        </div>
        {user.role === 'admin' && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" />
            {showForm ? 'Tutup Form' : 'Buat Pengumuman'}
          </button>
        )}
      </div>

      {user.role === 'admin' && showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3"
        >
          <h3 className="font-semibold text-sm text-slate-800">Terbitkan Pengumuman Baru</h3>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Judul pengumuman..."
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <textarea
            required
            rows={3}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Isi pengumuman lengkap..."
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-xl"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl"
            >
              Terbitkan
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3.5">
        {items.length === 0 && (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500 text-sm">
            Belum ada pengumuman saat ini.
          </div>
        )}
        {items.map((item) => (
          <article
            key={item.id}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-200 transition-colors"
          >
            <div className="flex justify-between items-start gap-3">
              <h3 className="font-bold text-lg text-slate-900">{item.title}</h3>
              {user.role === 'admin' && (
                <button
                  onClick={() => onDelete(item.id)}
                  className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Hapus pengumuman"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed whitespace-pre-line">
              {item.content}
            </p>
            <p className="text-xs text-slate-400 mt-4 pt-3 border-t border-slate-100">
              Oleh <span className="font-medium text-slate-600">{item.authorName}</span> •{' '}
              {formatTanggal(item.createdAt)}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

// --- HALAMAN PENGADUAN ---
function ComplaintsView({ user, items, onAdd, onUpdateStatus, onDelete }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [filterStatus, setFilterStatus] = useState('semua');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    onAdd({
      id: `cmp-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      rt: user.rt,
      reporterName: user.name,
      reporterId: user.id,
      status: 'menunggu',
      createdAt: Date.now(),
    });
    setTitle('');
    setDescription('');
  };

  const filtered = useMemo(() => {
    return items.filter((c) => filterStatus === 'semua' || c.status === filterStatus);
  }, [items, filterStatus]);

  const statusMeta = {
    menunggu: { label: 'Menunggu', cls: 'bg-amber-100 text-amber-800 border-amber-200', icon: Clock },
    diproses: { label: 'Diproses', cls: 'bg-blue-100 text-blue-800 border-blue-200', icon: AlertCircle },
    selesai: { label: 'Selesai', cls: 'bg-emerald-100 text-emerald-800 border-emerald-200', icon: CheckCircle2 },
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Pengaduan Warga</h2>
        <p className="text-sm text-slate-500 mt-1">
          Laporkan kendala fasilitas atau lingkungan agar segera ditindaklanjuti.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3"
      >
        <h3 className="font-semibold text-sm text-slate-800">Kirim Pengaduan Baru</h3>
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Judul masalah (contoh: Lampu jalan RT 02 mati)"
          className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <textarea
          required
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Jelaskan lokasi dan detail pengaduan..."
          className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl"
          >
            Kirim Aduan
          </button>
        </div>
      </form>

      <div className="flex flex-wrap gap-2">
        {['semua', 'menunggu', 'diproses', 'selesai'].map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors border ${
              filterStatus === st
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      <div className="space-y-3.5">
        {filtered.length === 0 && (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500 text-sm">
            Tidak ada pengaduan pada status ini.
          </div>
        )}
        {filtered.map((item) => {
          const meta = statusMeta[item.status] || statusMeta.menunggu;
          const StatusIcon = meta.icon;
          return (
            <div key={item.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex flex-wrap justify-between items-start gap-2">
                <h3 className="font-bold text-slate-900">{item.title}</h3>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${meta.cls}`}
                >
                  <StatusIcon className="w-3.5 h-3.5" />
                  {meta.label}
                </span>
              </div>
              <p className="text-sm text-slate-600 mt-2">{item.description}</p>
              <div className="flex flex-wrap justify-between items-center gap-3 mt-4 pt-3 border-t border-slate-100">
                <p className="text-xs text-slate-400">
                  Pelapor: <span className="font-medium text-slate-600">{item.reporterName}</span>{' '}
                  (RT {item.rt}) • {formatTanggal(item.createdAt)}
                </p>

                {user.role === 'admin' && (
                  <div className="flex items-center gap-2">
                    <select
                      value={item.status}
                      onChange={(e) => onUpdateStatus(item.id, e.target.value)}
                      className="text-xs font-medium border border-slate-300 rounded-lg px-2.5 py-1.5 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="menunggu">Menunggu</option>
                      <option value="diproses">Diproses</option>
                      <option value="selesai">Selesai</option>
                    </select>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                      title="Hapus aduan"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// --- HALAMAN SETORAN RT ---
function SetoranRTView({ user, items, onAdd, onDelete }) {
  const [rt, setRt] = useState('01');
  const [namaPenyetor, setNamaPenyetor] = useState('');
  const [nominal, setNominal] = useState('');
  const [periode, setPeriode] = useState('Desember 2026');
  const [keterangan, setKeterangan] = useState('Iuran Kas Bulanan');
  const [search, setSearch] = useState('');

  const totalTerkumpul = useMemo(
    () => items.reduce((acc, item) => acc + Number(item.nominal || 0), 0),
    [items]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.rt.toLowerCase().includes(q) ||
        i.namaPenyetor.toLowerCase().includes(q) ||
        i.periode.toLowerCase().includes(q) ||
        i.keterangan.toLowerCase().includes(q)
    );
  }, [items, search]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const angka = Number(nominal);
    if (!angka || angka <= 0) return;
    onAdd({
      id: `set-${Date.now()}`,
      rt: rt.padStart(2, '0'),
      namaPenyetor: namaPenyetor.trim(),
      nominal: angka,
      periode: periode.trim(),
      keterangan: keterangan.trim(),
      createdAt: Date.now(),
    });
    setNamaPenyetor('');
    setNominal('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Setoran RT</h2>
          <p className="text-sm text-slate-500 mt-1">Rekapitulasi iuran kas warga per RT.</p>
        </div>
        <div className="bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-sm">
          <p className="text-xs text-emerald-100">Total Kas Terkumpul</p>
          <p className="text-xl font-bold">{formatRupiah(totalTerkumpul)}</p>
        </div>
      </div>

      {user.role === 'admin' && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-3.5"
        >
          <h3 className="md:col-span-2 font-semibold text-sm text-slate-800">
            Catat Setoran Baru (Admin)
          </h3>
          <input
            required
            value={rt}
            onChange={(e) => setRt(e.target.value.replace(/\D/g, '').slice(0, 2))}
            placeholder="Nomor RT (contoh: 01)"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            required
            value={namaPenyetor}
            onChange={(e) => setNamaPenyetor(e.target.value)}
            placeholder="Nama penyetor / Pengurus RT"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            type="number"
            required
            min={1}
            value={nominal}
            onChange={(e) => setNominal(e.target.value)}
            placeholder="Nominal (Rp)"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            required
            value={periode}
            onChange={(e) => setPeriode(e.target.value)}
            placeholder="Periode (contoh: Desember 2026)"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            value={keterangan}
            onChange={(e) => setKeterangan(e.target.value)}
            placeholder="Keterangan"
            className="md:col-span-2 border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold"
            >
              Simpan Setoran
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <div className="relative max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari RT, penyetor, atau periode..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold">RT</th>
                <th className="px-4 py-3 font-semibold">Penyetor</th>
                <th className="px-4 py-3 font-semibold">Periode</th>
                <th className="px-4 py-3 font-semibold">Keterangan</th>
                <th className="px-4 py-3 font-semibold text-right">Nominal</th>
                {user.role === 'admin' && <th className="px-4 py-3 font-semibold text-center">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={user.role === 'admin' ? 6 : 5} className="px-4 py-8 text-center text-slate-500">
                    Belum ada catatan setoran.
                  </td>
                </tr>
              )}
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3 font-semibold whitespace-nowrap">RT {item.rt}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{item.namaPenyetor}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{item.periode}</td>
                  <td className="px-4 py-3 text-slate-500">{item.keterangan}</td>
                  <td className="px-4 py-3 text-right font-semibold text-emerald-700 whitespace-nowrap">
                    {formatRupiah(item.nominal)}
                  </td>
                  {user.role === 'admin' && (
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => onDelete(item.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                        title="Hapus setoran"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// --- HALAMAN DATA WARGA ---
const EMPTY_CITIZEN_FORM = {
  nik: '',
  noKK: '',
  nama: '',
  jenisKelamin: 'Laki-laki',
  tempatLahir: '',
  tanggalLahir: '',
  agama: 'Islam',
  statusPerkawinan: 'Kawin',
  pekerjaan: '',
  hubunganKeluarga: 'Kepala Keluarga',
  noTelepon: '',
  kampung: '',
  alamat: '',
  rt: '01',
  rw: '09',
  statusKependudukan: 'Tetap',
};

function DataWargaView({ user, items, settings, onAdd, onUpdate, onDelete }) {
  const [search, setSearch] = useState('');
  const [filterRT, setFilterRT] = useState('semua');
  const [filterStatus, setFilterStatus] = useState('semua');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_CITIZEN_FORM);
  const [formError, setFormError] = useState('');
  const [detailItem, setDetailItem] = useState(null);

  const isAdmin = user.role === 'admin';
  const shouldMask = !isAdmin && (settings?.maskNikForWarga ?? true);

  // Statistik Ringkas
  const stats = useMemo(() => {
    const uniqueKK = new Set(items.map((c) => c.noKK).filter(Boolean)).size;
    const tetap = items.filter((c) => c.statusKependudukan === 'Tetap').length;
    const sementara = items.filter((c) => c.statusKependudukan !== 'Tetap').length;
    return { total: items.length, uniqueKK, tetap, sementara };
  }, [items]);

  const rtOptions = useMemo(() => {
    const set = new Set(items.map((c) => c.rt).filter(Boolean));
    return Array.from(set).sort();
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((c) => {
      const matchSearch =
        !q ||
        c.nama.toLowerCase().includes(q) ||
        c.nik.toLowerCase().includes(q) ||
        c.noKK.toLowerCase().includes(q) ||
        c.kampung.toLowerCase().includes(q);
      const matchRT = filterRT === 'semua' || c.rt === filterRT;
      const matchStatus = filterStatus === 'semua' || c.statusKependudukan === filterStatus;
      return matchSearch && matchRT && matchStatus;
    });
  }, [items, search, filterRT, filterStatus]);

  const openAddForm = () => {
    setEditingId(null);
    setFormData(EMPTY_CITIZEN_FORM);
    setFormError('');
    setIsFormOpen(true);
  };

  const openEditForm = (item) => {
    setEditingId(item.id);
    setFormData({ ...item });
    setFormError('');
    setIsFormOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setFormError('');
    if (!/^\d{16}$/.test(formData.nik)) {
      setFormError('NIK harus tepat 16 digit angka.');
      return;
    }
    if (!/^\d{16}$/.test(formData.noKK)) {
      setFormError('Nomor KK harus tepat 16 digit angka.');
      return;
    }

    const payload = {
      ...formData,
      nama: formData.nama.trim(),
      kampung: formData.kampung.trim(),
      alamat: formData.alamat.trim(),
      rt: formData.rt.padStart(2, '0'),
      rw: formData.rw.padStart(2, '0'),
    };

    if (editingId) {
      onUpdate({ ...payload, id: editingId });
    } else {
      onAdd({ ...payload, id: `wrg-${Date.now()}`, createdAt: Date.now() });
    }
    setIsFormOpen(false);
  };

  const handleExportCSV = () => {
    const headers = [
      'NIK',
      'No. KK',
      'Nama Lengkap',
      'Jenis Kelamin',
      'Tempat Lahir',
      'Tanggal Lahir',
      'Agama',
      'Status Perkawinan',
      'Pekerjaan',
      'Hubungan Keluarga',
      'No. Telepon',
      'Lokasi Kampung',
      'Alamat Lengkap',
      'RT',
      'RW',
      'Status Kependudukan',
    ];
    const rows = filteredItems.map((c) => [
      `="${c.nik}"`,
      `="${c.noKK}"`,
      `"${c.nama}"`,
      c.jenisKelamin,
      `"${c.tempatLahir}"`,
      c.tanggalLahir,
      c.agama,
      c.statusPerkawinan,
      `"${c.pekerjaan}"`,
      c.hubunganKeluarga,
      `="${c.noTelepon}"`,
      `"${c.kampung}"`,
      `"${c.alamat}"`,
      `="${c.rt}"`,
      `="${c.rw}"`,
      c.statusKependudukan,
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `data_warga_rw09_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const statusBadge = {
    Tetap: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    Kontrak: 'bg-blue-100 text-blue-800 border-blue-200',
    Pendatang: 'bg-amber-100 text-amber-800 border-amber-200',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Data Warga</h2>
          <p className="text-sm text-slate-500 mt-1">
            {isAdmin
              ? 'Kelola data lengkap kependudukan, NIK, No. KK, dan lokasi kampung.'
              : 'Daftar ringkas warga RW 09 (NIK & No. KK disensor demi privasi).'}
          </p>
        </div>

        {isAdmin && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-semibold transition-colors"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
            <button
              onClick={openAddForm}
              className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold transition-colors shadow-sm"
            >
              <UserPlus className="w-4 h-4" />
              Tambah Warga
            </button>
          </div>
        )}
      </div>

      {/* Kartu Statistik */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Total Penduduk</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{stats.total}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Total KK Unik</p>
          <p className="text-2xl font-bold text-emerald-700 mt-1">{stats.uniqueKK}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Warga Tetap</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{stats.tetap}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Kontrak / Pendatang</p>
          <p className="text-2xl font-bold text-blue-700 mt-1">{stats.sementara}</p>
        </div>
      </div>

      {/* Tabel & Filter */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row gap-3 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari Nama, NIK, No. KK, atau Kampung..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              value={filterRT}
              onChange={(e) => setFilterRT(e.target.value)}
              className="text-xs font-semibold border border-slate-200 rounded-xl px-3 py-2 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="semua">Semua RT</option>
              {rtOptions.map((rt) => (
                <option key={rt} value={rt}>
                  RT {rt}
                </option>
              ))}
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="text-xs font-semibold border border-slate-200 rounded-xl px-3 py-2 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="semua">Semua Status</option>
              <option value="Tetap">Tetap</option>
              <option value="Kontrak">Kontrak</option>
              <option value="Pendatang">Pendatang</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Nama & Hubungan</th>
                <th className="px-4 py-3 font-semibold">NIK / No. KK</th>
                <th className="px-4 py-3 font-semibold">Lokasi Kampung / RT</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    Tidak ada data warga yang cocok dengan pencarian.
                  </td>
                </tr>
              )}
              {filteredItems.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <p className="font-semibold text-slate-900">{c.nama}</p>
                    <p className="text-xs text-slate-500">
                      {c.hubunganKeluarga} • {c.jenisKelamin}
                    </p>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap font-mono text-xs">
                    <p className="text-slate-800 font-medium">
                      NIK: {shouldMask ? maskNumber(c.nik) : c.nik}
                    </p>
                    <p className="text-slate-500">
                      KK: {shouldMask ? maskNumber(c.noKK) : c.noKK}
                    </p>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <p className="text-slate-800 font-medium">{c.kampung}</p>
                    <p className="text-xs text-slate-500">
                      RT {c.rt} / RW {c.rw} • {c.alamat}
                    </p>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                        statusBadge[c.statusKependudukan] || statusBadge.Tetap
                      }`}
                    >
                      {c.statusKependudukan}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-center">
                    <div className="inline-flex items-center gap-1">
                      <button
                        onClick={() => setDetailItem(c)}
                        className="p-1.5 text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors"
                        title="Lihat Detail"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {isAdmin && (
                        <>
                          <button
                            onClick={() => openEditForm(c)}
                            className="p-1.5 text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit Data"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onDelete(c.id)}
                            className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Hapus Data"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Tambah / Edit Warga */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {editingId ? 'Edit Data Warga' : 'Tambah Data Warga Baru'}
              </h3>
              <button
                onClick={() => setIsFormOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4">
              {formError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    NIK (16 Digit Angka) *
                  </label>
                  <input
                    required
                    value={formData.nik}
                    onChange={(e) =>
                      setFormData({ ...formData, nik: e.target.value.replace(/\D/g, '').slice(0, 16) })
                    }
                    placeholder="337201..."
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nomor KK (16 Digit Angka) *
                  </label>
                  <input
                    required
                    value={formData.noKK}
                    onChange={(e) =>
                      setFormData({ ...formData, noKK: e.target.value.replace(/\D/g, '').slice(0, 16) })
                    }
                    placeholder="337201..."
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nama Lengkap *
                  </label>
                  <input
                    required
                    value={formData.nama}
                    onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                    placeholder="Sesuai KTP"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Jenis Kelamin
                  </label>
                  <select
                    value={formData.jenisKelamin}
                    onChange={(e) => setFormData({ ...formData, jenisKelamin: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Agama</label>
                  <select
                    value={formData.agama}
                    onChange={(e) => setFormData({ ...formData, agama: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {['Islam', 'Kristen', 'Katolik', 'Hindu', 'Buddha', 'Konghucu'].map((ag) => (
                      <option key={ag} value={ag}>
                        {ag}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tempat Lahir *
                  </label>
                  <input
                    required
                    value={formData.tempatLahir}
                    onChange={(e) => setFormData({ ...formData, tempatLahir: e.target.value })}
                    placeholder="Contoh: Surakarta"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tanggal Lahir *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.tanggalLahir}
                    onChange={(e) => setFormData({ ...formData, tanggalLahir: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Status Perkawinan
                  </label>
                  <select
                    value={formData.statusPerkawinan}
                    onChange={(e) => setFormData({ ...formData, statusPerkawinan: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {['Belum Kawin', 'Kawin', 'Cerai Hidup', 'Cerai Mati'].map((sp) => (
                      <option key={sp} value={sp}>
                        {sp}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Hubungan dalam Keluarga
                  </label>
                  <select
                    value={formData.hubunganKeluarga}
                    onChange={(e) => setFormData({ ...formData, hubunganKeluarga: e.target.value })}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {['Kepala Keluarga', 'Istri', 'Anak', 'Famili Lain'].map((hk) => (
                      <option key={hk} value={hk}>
                        {hk}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Pekerjaan *
                  </label>
                  <input
                    required
                    value={formData.pekerjaan}
                    onChange={(e) => setFormData({ ...formData, pekerjaan: e.target.value })}
                    placeholder="Contoh: Karyawan Swasta"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    No. Telepon / WhatsApp *
                  </label>
                  <input
                    required
                    value={formData.noTelepon}
                    onChange={(e) => setFormData({ ...formData, noTelepon: e.target.value })}
                    placeholder="0812..."
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Lokasi Kampung / Blok / Dusun *
                  </label>
                  <input
                    required
                    value={formData.kampung}
                    onChange={(e) => setFormData({ ...formData, kampung: e.target.value })}
                    placeholder="Contoh: Kampung Mawar Indah"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Status Kependudukan
                  </label>
                  <select
                    value={formData.statusKependudukan}
                    onChange={(e) =>
                      setFormData({ ...formData, statusKependudukan: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Tetap">Tetap</option>
                    <option value="Kontrak">Kontrak</option>
                    <option value="Pendatang">Pendatang</option>
                  </select>
                </div>

                <div className="sm:col-span-2 grid grid-cols-4 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Alamat Lengkap (Jalan / Gang / No.) *
                    </label>
                    <input
                      required
                      value={formData.alamat}
                      onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
                      placeholder="Jl. Melati No. 12"
                      className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">RT *</label>
                    <input
                      required
                      value={formData.rt}
                      onChange={(e) =>
                        setFormData({ ...formData, rt: e.target.value.replace(/\D/g, '').slice(0, 2) })
                      }
                      placeholder="01"
                      className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">RW *</label>
                    <input
                      required
                      value={formData.rw}
                      onChange={(e) =>
                        setFormData({ ...formData, rw: e.target.value.replace(/\D/g, '').slice(0, 2) })
                      }
                      placeholder="09"
                      className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2 text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl"
                >
                  {editingId ? 'Simpan Perubahan' : 'Simpan Data Warga'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Detail Biodata Warga */}
      {detailItem && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="bg-emerald-600 text-white p-6 flex items-start justify-between">
              <div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full mb-2">
                  {detailItem.statusKependudukan} • RT {detailItem.rt} / RW {detailItem.rw}
                </span>
                <h3 className="text-xl font-bold">{detailItem.nama}</h3>
                <p className="text-sm text-emerald-100 mt-0.5">
                  {detailItem.hubunganKeluarga} • {detailItem.jenisKelamin}
                </p>
              </div>
              <button
                onClick={() => setDetailItem(null)}
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-3.5 text-sm">
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/70">
                <div>
                  <p className="text-[11px] text-slate-500 flex items-center gap-1">
                    <CreditCard className="w-3.5 h-3.5" /> NIK
                  </p>
                  <p className="font-mono font-semibold text-slate-900 mt-0.5">
                    {shouldMask ? maskNumber(detailItem.nik) : detailItem.nik}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Home className="w-3.5 h-3.5" /> Nomor KK
                  </p>
                  <p className="font-mono font-semibold text-slate-900 mt-0.5">
                    {shouldMask ? maskNumber(detailItem.noKK) : detailItem.noKK}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> Tempat, Tgl Lahir
                  </p>
                  <p className="font-medium text-slate-800 mt-0.5">
                    {detailItem.tempatLahir}, {detailItem.tanggalLahir}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Agama / Perkawinan</p>
                  <p className="font-medium text-slate-800 mt-0.5">
                    {detailItem.agama} • {detailItem.statusPerkawinan}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <Briefcase className="w-3.5 h-3.5" /> Pekerjaan
                  </p>
                  <p className="font-medium text-slate-800 mt-0.5">{detailItem.pekerjaan}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5" /> Telepon / WA
                  </p>
                  <p className="font-medium text-slate-800 mt-0.5">{detailItem.noTelepon}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> Lokasi Kampung & Alamat
                </p>
                <p className="font-semibold text-slate-900 mt-0.5">{detailItem.kampung}</p>
                <p className="text-slate-600">
                  {detailItem.alamat}, RT {detailItem.rt} / RW {detailItem.rw}
                </p>
              </div>

              <div className="pt-3 flex justify-end">
                <button
                  onClick={() => setDetailItem(null)}
                  className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- HALAMAN PETA RW (INTEGRASI MAP) ---
function MapView({ user, settings, locations, onAdd, onDelete }) {
  const [selectedLoc, setSelectedLoc] = useState(locations[0] || null);
  const [filterCat, setFilterCat] = useState('semua');
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Fasilitas Umum');
  const [rt, setRt] = useState('01');
  const [lat, setLat] = useState(String(settings.mapCenterLat || -7.5585));
  const [lng, setLng] = useState(String(settings.mapCenterLng || 110.8285));
  const [description, setDescription] = useState('');

  const isAdmin = user.role === 'admin';

  const activeLat = selectedLoc ? selectedLoc.lat : settings.mapCenterLat || -7.5585;
  const activeLng = selectedLoc ? selectedLoc.lng : settings.mapCenterLng || 110.8285;
  const bbox = `${activeLng - 0.008},${activeLat - 0.005},${activeLng + 0.008},${activeLat + 0.005}`;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${activeLat},${activeLng}`;

  const filteredLocations = useMemo(() => {
    if (filterCat === 'semua') return locations;
    return locations.filter((l) => l.category === filterCat);
  }, [locations, filterCat]);

  const handleAdd = (e) => {
    e.preventDefault();
    const parsedLat = parseFloat(lat);
    const parsedLng = parseFloat(lng);
    if (isNaN(parsedLat) || isNaN(parsedLng)) return;
    const newLoc = {
      id: `loc-${Date.now()}`,
      name: name.trim(),
      category,
      rt: rt.padStart(2, '0'),
      lat: parsedLat,
      lng: parsedLng,
      description: description.trim(),
    };
    onAdd(newLoc);
    setSelectedLoc(newLoc);
    setName('');
    setDescription('');
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Peta Wilayah {settings.rwName}</h2>
          <p className="text-sm text-slate-500 mt-1">
            Lokasi fasilitas umum, pos kamling, dan tempat ibadah di lingkungan {settings.kelurahan}.
          </p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" />
            {showForm ? 'Tutup Form' : 'Tambah Titik Lokasi'}
          </button>
        )}
      </div>

      {isAdmin && showForm && (
        <form
          onSubmit={handleAdd}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-3.5"
        >
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama Lokasi"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm bg-white"
          >
            <option value="Fasilitas Umum">Fasilitas Umum</option>
            <option value="Keamanan">Keamanan</option>
            <option value="Ibadah">Ibadah</option>
          </select>
          <input
            required
            value={rt}
            onChange={(e) => setRt(e.target.value.replace(/\D/g, '').slice(0, 2))}
            placeholder="RT (01)"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              required
              type="number"
              step="any"
              value={lat}
              onChange={(e) => setLat(e.target.value)}
              placeholder="Latitude"
              className="border border-slate-300 rounded-xl px-3 py-2 text-sm"
            />
            <input
              required
              type="number"
              step="any"
              value={lng}
              onChange={(e) => setLng(e.target.value)}
              placeholder="Longitude"
              className="border border-slate-300 rounded-xl px-3 py-2 text-sm"
            />
          </div>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Keterangan singkat..."
            className="md:col-span-2 border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
          />
          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold"
            >
              Simpan Lokasi
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <iframe
            title="Peta RW"
            src={mapUrl}
            className="w-full h-[380px] border-0"
            loading="lazy"
          />
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {['semua', 'Fasilitas Umum', 'Keamanan', 'Ibadah'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCat(cat)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                  filterCat === cat
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="space-y-2 max-h-[300px] overflow-y-auto">
            {filteredLocations.map((loc) => (
              <div
                key={loc.id}
                onClick={() => setSelectedLoc(loc)}
                className={`p-3 rounded-xl border cursor-pointer transition-colors ${
                  selectedLoc?.id === loc.id
                    ? 'bg-emerald-50 border-emerald-300'
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="flex justify-between items-start gap-2">
                  <p className="font-semibold text-sm text-slate-900">{loc.name}</p>
                  {isAdmin && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(loc.id);
                      }}
                      className="text-slate-400 hover:text-red-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {loc.category} • RT {loc.rt}
                </p>
                {loc.description && (
                  <p className="text-xs text-slate-600 mt-1">{loc.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- HALAMAN JADWAL & ABSENSI RONDA MALAM ---
const HARI_OPTIONS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

function JadwalRondaView({ user, items, absensi = [], onAdd, onDelete, onAddAbsensi, onDeleteAbsensi }) {
  const [subTab, setSubTab] = useState('jadwal');
  const [filterHari, setFilterHari] = useState('semua');
  const [showForm, setShowForm] = useState(false);

  const [hari, setHari] = useState('Senin');
  const [rt, setRt] = useState('01');
  const [pos, setPos] = useState('');
  const [koordinator, setKoordinator] = useState('');
  const [anggota, setAnggota] = useState('');
  const [jam, setJam] = useState('22:00 - 04:00 WIB');

  // Form Absensi Ronda
  const [absTanggal, setAbsTanggal] = useState(new Date().toISOString().slice(0, 10));
  const [absNama, setAbsNama] = useState(user.name || '');
  const [absRt, setAbsRt] = useState(user.rt === '00' ? '01' : user.rt || '01');
  const [absPos, setAbsPos] = useState('Pos Kamling Utama RT 01');
  const [absStatus, setAbsStatus] = useState('Hadir');
  const [absCatatan, setAbsCatatan] = useState('');

  const isAdmin = user.role === 'admin';

  const filtered = useMemo(() => {
    if (filterHari === 'semua') return items;
    return items.filter((i) => i.hari === filterHari);
  }, [items, filterHari]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!pos.trim() || !koordinator.trim()) return;
    onAdd({
      id: `rnd-${Date.now()}`,
      hari,
      rt: rt.padStart(2, '0'),
      pos: pos.trim(),
      koordinator: koordinator.trim(),
      anggota: anggota.trim(),
      jam: jam.trim() || '22:00 - 04:00 WIB',
    });
    setPos('');
    setKoordinator('');
    setAnggota('');
    setShowForm(false);
  };

  const handleAbsenSubmit = (e) => {
    e.preventDefault();
    if (!absNama.trim()) return;
    const d = new Date(absTanggal + 'T00:00:00');
    const namaHari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'][d.getDay()] || 'Senin';
    onAddAbsensi({
      id: `abs-${Date.now()}`,
      tanggal: absTanggal,
      hari: namaHari,
      rt: absRt.padStart(2, '0'),
      pos: absPos.trim(),
      nama: absNama.trim(),
      status: absStatus,
      catatan: absCatatan.trim() || '-',
    });
    setAbsCatatan('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Jadwal & Absensi Ronda</h2>
          <p className="text-sm text-slate-500 mt-1">
            Daftar petugas jaga keamanan lingkungan dan rekap kehadiran ronda malam.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex bg-slate-200/70 p-1 rounded-xl">
            <button
              onClick={() => setSubTab('jadwal')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                subTab === 'jadwal' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Jadwal Ronda
            </button>
            <button
              onClick={() => setSubTab('absensi')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                subTab === 'absensi' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Absensi ({absensi.length})
            </button>
          </div>
          {isAdmin && subTab === 'jadwal' && (
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold transition-colors"
            >
              <Plus className="w-4 h-4" />
              {showForm ? 'Tutup Form' : 'Tambah Jadwal'}
            </button>
          )}
        </div>
      </div>

      {subTab === 'absensi' ? (
        <div className="space-y-5">
          <form
            onSubmit={handleAbsenSubmit}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5"
          >
            <h3 className="md:col-span-2 lg:col-span-3 font-semibold text-sm text-slate-800">
              Catat Kehadiran Ronda Malam
            </h3>
            <input
              type="date"
              required
              value={absTanggal}
              onChange={(e) => setAbsTanggal(e.target.value)}
              className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <input
              required
              value={absNama}
              onChange={(e) => setAbsNama(e.target.value)}
              placeholder="Nama petugas ronda"
              className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <input
              required
              value={absRt}
              onChange={(e) => setAbsRt(e.target.value.replace(/\D/g, '').slice(0, 2))}
              placeholder="RT (01)"
              className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <input
              required
              value={absPos}
              onChange={(e) => setAbsPos(e.target.value)}
              placeholder="Nama pos kamling"
              className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <select
              value={absStatus}
              onChange={(e) => setAbsStatus(e.target.value)}
              className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Hadir">Hadir</option>
              <option value="Izin">Izin</option>
              <option value="Tidak Hadir">Tidak Hadir</option>
            </select>
            <input
              value={absCatatan}
              onChange={(e) => setAbsCatatan(e.target.value)}
              placeholder="Catatan (opsional)"
              className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <div className="md:col-span-2 lg:col-span-3 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold"
              >
                Simpan Absensi
              </button>
            </div>
          </form>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Tanggal</th>
                    <th className="px-4 py-3 font-semibold">Nama Petugas</th>
                    <th className="px-4 py-3 font-semibold">Pos / RT</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Catatan</th>
                    {isAdmin && <th className="px-4 py-3 font-semibold text-center">Aksi</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {absensi.length === 0 && (
                    <tr>
                      <td colSpan={isAdmin ? 6 : 5} className="px-4 py-8 text-center text-slate-500">
                        Belum ada data absensi ronda.
                      </td>
                    </tr>
                  )}
                  {absensi.map((a) => (
                    <tr key={a.id} className="hover:bg-slate-50/80">
                      <td className="px-4 py-3 whitespace-nowrap text-xs">
                        <p className="font-semibold text-slate-800">{a.tanggal}</p>
                        <p className="text-slate-500">{a.hari}</p>
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap">
                        {a.nama}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-xs">
                        <p className="text-slate-800">{a.pos}</p>
                        <p className="text-slate-500">RT {a.rt}</p>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                            a.status === 'Hadir'
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                              : a.status === 'Izin'
                              ? 'bg-amber-100 text-amber-800 border-amber-200'
                              : 'bg-red-100 text-red-800 border-red-200'
                          }`}
                        >
                          {a.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">{a.catatan}</td>
                      {isAdmin && (
                        <td className="px-4 py-3 text-center">
                          <button
                            onClick={() => onDeleteAbsensi(a.id)}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <>
          {isAdmin && showForm && (
            <form
              onSubmit={handleSubmit}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-3.5"
            >
              <h3 className="md:col-span-2 font-semibold text-sm text-slate-800">
                Tambah Jadwal Ronda Baru (Admin)
              </h3>
              <select
                value={hari}
                onChange={(e) => setHari(e.target.value)}
                className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {HARI_OPTIONS.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
              <input
                required
                value={rt}
                onChange={(e) => setRt(e.target.value.replace(/\D/g, '').slice(0, 2))}
                placeholder="Nomor RT (contoh: 01)"
                className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <input
                required
                value={pos}
                onChange={(e) => setPos(e.target.value)}
                placeholder="Nama Pos Kamling (contoh: Pos Utama RT 01)"
                className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <input
                required
                value={koordinator}
                onChange={(e) => setKoordinator(e.target.value)}
                placeholder="Nama Koordinator Regu"
                className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <input
                value={jam}
                onChange={(e) => setJam(e.target.value)}
                placeholder="Jam jaga (contoh: 22:00 - 04:00 WIB)"
                className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <input
                required
                value={anggota}
                onChange={(e) => setAnggota(e.target.value)}
                placeholder="Daftar anggota (pisahkan dengan koma)"
                className="md:col-span-2 border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <div className="md:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold"
                >
                  Simpan Jadwal
                </button>
              </div>
            </form>
          )}

          <div className="flex flex-wrap gap-2">
            {['semua', ...HARI_OPTIONS].map((h) => (
              <button
                key={h}
                onClick={() => setFilterHari(h)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors border ${
                  filterHari === h
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {h}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.length === 0 && (
              <div className="md:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500 text-sm">
                Belum ada jadwal ronda untuk hari ini.
              </div>
            )}
            {filtered.map((item) => (
              <div
                key={item.id}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-200 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                      <Moon className="w-3.5 h-3.5" /> {item.hari}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                      RT {item.rt}
                    </span>
                  </div>
                  {isAdmin && (
                    <button
                      onClick={() => onDelete(item.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                      title="Hapus jadwal"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <h3 className="font-bold text-slate-900 mt-3">{item.pos}</h3>
                <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {item.jam}
                </p>
                <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5 text-sm">
                  <p className="text-slate-700">
                    <span className="text-xs text-slate-500">Koordinator:</span>{' '}
                    <strong className="text-slate-900">{item.koordinator}</strong>
                  </p>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    <span className="text-slate-500 font-medium">Anggota:</span> {item.anggota}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// --- HALAMAN PENGATURAN APLIKASI ---
function SettingsView({ user, settings, theme, onToggleTheme, onSave, onExportBackup, onImportBackup }) {
  const [form, setForm] = useState(settings);
  const [savedNotice, setSavedNotice] = useState(false);
  const [importMsg, setImportMsg] = useState('');
  const isAdmin = user.role === 'admin';

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      iuranDefault: Number(form.iuranDefault) || 0,
      mapCenterLat: parseFloat(form.mapCenterLat) || -7.5585,
      mapCenterLng: parseFloat(form.mapCenterLng) || 110.8285,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleFileImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        onImportBackup(parsed);
        setImportMsg('Data backup berhasil dipulihkan!');
      } catch {
        setImportMsg('File JSON tidak valid.');
      }
      setTimeout(() => setImportMsg(''), 3500);
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Pengaturan Aplikasi</h2>
        <p className="text-sm text-slate-500 mt-1">
          Kelola identitas wilayah, parameter keuangan, koordinat peta, privasi, dan cadangan data.
        </p>
      </div>

      {!isAdmin && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-sm flex items-center gap-2.5">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>
            Anda masuk sebagai <strong>Warga</strong>. Pengaturan ini hanya dapat dilihat. Gunakan
            akun <strong>Admin</strong> untuk menyimpan perubahan.
          </span>
        </div>
      )}

      {savedNotice && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          Pengaturan aplikasi berhasil disimpan!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Identitas Wilayah */}
        <section className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Building2 className="w-4 h-4 text-emerald-600" />
            <h3 className="font-bold text-slate-800">Identitas Wilayah & Pengurus</h3>
          </div>

          <div className="flex flex-wrap items-center gap-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <AppLogo logoUrl={form.logoUrl} size="lg" />
            <div className="flex-1 min-w-[200px]">
              <p className="text-sm font-semibold text-slate-800">Logo Aplikasi</p>
              <p className="text-xs text-slate-500 mt-0.5">
                Tampil di halaman Login, Sidebar, dan Header Mobile. Format PNG/JPG/SVG (maks. 1 MB).
              </p>
              {isAdmin && (
                <div className="flex flex-wrap gap-2 mt-2.5">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5" /> Ganti Logo
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/svg+xml,image/webp"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file || file.size > 1024 * 1024) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          const newLogoUrl = String(reader.result);
                          setForm((prev) => ({ ...prev, logoUrl: newLogoUrl }));
                          onSave({ ...settings, logoUrl: newLogoUrl });
                        };
                        reader.readAsDataURL(file);
                      }}
                    />
                  </label>
                  {form.logoUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setForm((prev) => ({ ...prev, logoUrl: '' }));
                        onSave({ ...settings, logoUrl: '' });
                      }}
                      className="px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      Gunakan Default
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Aplikasi
              </label>
              <input
                disabled={!isAdmin}
                value={form.appName}
                onChange={(e) => setForm({ ...form, appName: e.target.value })}
                placeholder="Contoh: Ruang Warga Connect"
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm disabled:bg-slate-50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama RW (Tampil di Peta & Header)
              </label>
              <input
                disabled={!isAdmin}
                value={form.rwName}
                onChange={(e) => setForm({ ...form, rwName: e.target.value })}
                placeholder="Contoh: RW 09"
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm disabled:bg-slate-50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kelurahan / Desa
              </label>
              <input
                disabled={!isAdmin}
                value={form.kelurahan}
                onChange={(e) => setForm({ ...form, kelurahan: e.target.value })}
                placeholder="Contoh: Mawar Indah"
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm disabled:bg-slate-50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kota / Kabupaten
              </label>
              <input
                disabled={!isAdmin}
                value={form.kota}
                onChange={(e) => setForm({ ...form, kota: e.target.value })}
                placeholder="Contoh: Surakarta"
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm disabled:bg-slate-50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nominal Iuran Default / Bulan (Rp)
              </label>
              <input
                disabled={!isAdmin}
                type="number"
                value={form.iuranDefault}
                onChange={(e) => setForm({ ...form, iuranDefault: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm disabled:bg-slate-50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Info Rekening / E-Wallet Kas RW
              </label>
              <input
                disabled={!isAdmin}
                value={form.bankInfo}
                onChange={(e) => setForm({ ...form, bankInfo: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm disabled:bg-slate-50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Latitude Pusat Peta
              </label>
              <input
                disabled={!isAdmin}
                type="number"
                step="any"
                value={form.mapCenterLat}
                onChange={(e) => setForm({ ...form, mapCenterLat: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm disabled:bg-slate-50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Longitude Pusat Peta
              </label>
              <input
                disabled={!isAdmin}
                type="number"
                step="any"
                value={form.mapCenterLng}
                onChange={(e) => setForm({ ...form, mapCenterLng: e.target.value })}
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2 text-sm disabled:bg-slate-50"
              />
            </div>
          </div>

          <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Sensor NIK & No. KK untuk Akun Warga
              </p>
              <p className="text-xs text-slate-500">
                Melindungi data sensitif agar hanya Admin yang melihat 16 digit penuh.
              </p>
            </div>
            <input
              disabled={!isAdmin}
              type="checkbox"
              checked={form.maskNikForWarga}
              onChange={(e) => setForm({ ...form, maskNikForWarga: e.target.checked })}
              className="w-5 h-5 accent-emerald-600"
            />
          </label>

          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Mode Tampilan Aplikasi
              </p>
              <p className="text-xs text-slate-500">
                Pilih tampilan terang atau gelap sesuai kenyamanan mata Anda.
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-500" /> Mode Terang
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-600" /> Mode Gelap
                </>
              )}
            </button>
          </div>
        </section>

        {isAdmin && (
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold transition-colors shadow-sm"
            >
              <Save className="w-4 h-4" /> Simpan Semua Pengaturan
            </button>
          </div>
        )}
      </form>
    </div>
  );
}

// --- HALAMAN DATA PENGURUS RW & RT ---
function PengurusView({ user, settings, items, onAdd, onDelete }) {
  const [filterTingkat, setFilterTingkat] = useState('semua');
  const [showForm, setShowForm] = useState(false);

  const [nama, setNama] = useState('');
  const [jabatan, setJabatan] = useState('');
  const [tingkat, setTingkat] = useState('RT');
  const [wilayah, setWilayah] = useState('RT 01');
  const [noTelepon, setNoTelepon] = useState('');
  const [periode, setPeriode] = useState('2024 - 2027');

  const isAdmin = user.role === 'admin';

  const filtered = useMemo(() => {
    if (filterTingkat === 'semua') return items;
    return items.filter((p) => p.tingkat === filterTingkat);
  }, [items, filterTingkat]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nama.trim() || !jabatan.trim()) return;
    onAdd({
      id: `pgr-${Date.now()}`,
      nama: nama.trim(),
      jabatan: jabatan.trim(),
      tingkat,
      wilayah: wilayah.trim(),
      noTelepon: noTelepon.trim(),
      periode: periode.trim(),
    });
    setNama('');
    setJabatan('');
    setNoTelepon('');
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Data Pengurus RW & RT</h2>
          <p className="text-sm text-slate-500 mt-1">
            Struktur organisasi dan kontak resmi pengurus {settings.rwName} ({settings.kelurahan}).
          </p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" />
            {showForm ? 'Tutup Form' : 'Tambah Pengurus'}
          </button>
        )}
      </div>

      {isAdmin && showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-3.5"
        >
          <h3 className="md:col-span-2 font-semibold text-sm text-slate-800">
            Tambah Pengurus Baru (Admin)
          </h3>
          <input
            required
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Nama lengkap pengurus"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            required
            value={jabatan}
            onChange={(e) => setJabatan(e.target.value)}
            placeholder="Jabatan (contoh: Ketua RT 04)"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <select
            value={tingkat}
            onChange={(e) => setTingkat(e.target.value)}
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="RW">Tingkat RW</option>
            <option value="RT">Tingkat RT</option>
          </select>
          <input
            required
            value={wilayah}
            onChange={(e) => setWilayah(e.target.value)}
            placeholder="Wilayah (contoh: RW 09 atau RT 04)"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            required
            value={noTelepon}
            onChange={(e) => setNoTelepon(e.target.value)}
            placeholder="No. Telepon / WA (0812...)"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            value={periode}
            onChange={(e) => setPeriode(e.target.value)}
            placeholder="Periode (contoh: 2024 - 2027)"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold"
            >
              Simpan Pengurus
            </button>
          </div>
        </form>
      )}

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'semua', label: 'Semua Pengurus' },
          { id: 'RW', label: 'Pengurus RW' },
          { id: 'RT', label: 'Pengurus RT' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setFilterTingkat(t.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
              filterTingkat === t.id
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.length === 0 && (
          <div className="md:col-span-3 bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500 text-sm">
            Belum ada data pengurus pada kategori ini.
          </div>
        )}
        {filtered.map((p) => {
          const waNumber = p.noTelepon.replace(/\D/g, '').replace(/^0/, '62');
          return (
            <div
              key={p.id}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                      p.tingkat === 'RW'
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    }`}
                  >
                    {p.tingkat} • {p.wilayah}
                  </span>
                  {isAdmin && (
                    <button
                      onClick={() => onDelete(p.id)}
                      className="p-1 text-slate-400 hover:text-red-600 rounded-lg"
                      title="Hapus pengurus"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <h3 className="font-bold text-slate-900 mt-3">{p.nama}</h3>
                <p className="text-sm font-medium text-emerald-700">{p.jabatan}</p>
                <p className="text-xs text-slate-400 mt-1">Periode: {p.periode}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <a
                  href={`tel:${p.noTelepon}`}
                  className="text-xs font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1"
                >
                  <Phone className="w-3.5 h-3.5" /> {p.noTelepon}
                </a>
                {waNumber && (
                  <a
                    href={`https://wa.me/${waNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                  >
                    WhatsApp
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// --- HALAMAN SURAT PENGANTAR RT/RW OTOMATIS ---
function SuratPengantarView({ user, items, settings, pengurusList = [], onAdd, onUpdateStatus, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [previewItem, setPreviewItem] = useState(null);

  const [nama, setNama] = useState(user.name || '');
  const [nik, setNik] = useState('');
  const [tempatTglLahir, setTempatTglLahir] = useState('');
  const [jenisKelamin, setJenisKelamin] = useState('Laki-laki');
  const [alamat, setAlamat] = useState('');
  const [rt, setRt] = useState(user.rt === '00' ? '01' : user.rt || '01');
  const [keperluan, setKeperluan] = useState('Surat Keterangan Domisili');

  const ketuaRWName = useMemo(() => {
    const found = pengurusList.find(
      (p) =>
        p.tingkat === 'RW' &&
        (p.jabatan || '').toLowerCase().includes('ketua')
    );
    return found ? found.nama : settings.ketuaRW;
  }, [pengurusList, settings.ketuaRW]);
  const isAdmin = user.role === 'admin';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nama.trim() || !keperluan.trim()) return;
    const urutan = String(items.length + 1).padStart(3, '0');
    const now = new Date();
    const romanMonths = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
    const nomorSurat = `${urutan}/${(settings.rwName || 'RW09').replace(/\s+/g, '')}/${romanMonths[now.getMonth()]}/${now.getFullYear()}`;
    onAdd({
      id: `srt-${Date.now()}`,
      nomorSurat,
      nama: nama.trim(),
      nik: nik.trim() || '-',
      tempatTglLahir: tempatTglLahir.trim() || '-',
      jenisKelamin,
      alamat: alamat.trim() || `RT ${rt.padStart(2, '0')} / ${settings.rwName}`,
      keperluan: keperluan.trim(),
      rt: rt.padStart(2, '0'),
      status: isAdmin ? 'disetujui' : 'menunggu',
      createdAt: Date.now(),
    });
    setNik('');
    setTempatTglLahir('');
    setAlamat('');
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Surat Pengantar RT/RW</h2>
          <p className="text-sm text-slate-500 mt-1">
            Ajukan surat pengantar secara otomatis dan cetak langsung dalam format resmi.
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" />
          {showForm ? 'Tutup Form' : 'Buat Pengajuan Surat'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-3.5"
        >
          <h3 className="md:col-span-2 font-semibold text-sm text-slate-800">
            Formulir Pengajuan Surat Pengantar
          </h3>
          <input
            required
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Nama lengkap sesuai KTP"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            required
            value={nik}
            onChange={(e) => setNik(e.target.value.replace(/\D/g, '').slice(0, 16))}
            placeholder="NIK (16 digit angka)"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            required
            value={tempatTglLahir}
            onChange={(e) => setTempatTglLahir(e.target.value)}
            placeholder="Tempat, Tanggal Lahir (cth: Surakarta, 12 Mei 1990)"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <select
            value={jenisKelamin}
            onChange={(e) => setJenisKelamin(e.target.value)}
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="Laki-laki">Laki-laki</option>
            <option value="Perempuan">Perempuan</option>
          </select>
          <input
            required
            value={alamat}
            onChange={(e) => setAlamat(e.target.value)}
            placeholder="Alamat lengkap (Jalan/Gang/No. Rumah)"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            required
            value={rt}
            onChange={(e) => setRt(e.target.value.replace(/\D/g, '').slice(0, 2))}
            placeholder="RT (01)"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            required
            value={keperluan}
            onChange={(e) => setKeperluan(e.target.value)}
            placeholder="Keperluan (cth: Domisili, KTP, SKCK, Usaha)"
            className="md:col-span-2 border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold"
            >
              Simpan Pengajuan
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {items.length === 0 && (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500 text-sm">
            Belum ada pengajuan surat pengantar.
          </div>
        )}
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono font-semibold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-lg">
                  {item.nomorSurat}
                </span>
                <span
                  className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                    item.status === 'disetujui'
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                      : 'bg-amber-100 text-amber-800 border-amber-200'
                  }`}
                >
                  {item.status === 'disetujui' ? 'Disetujui' : 'Menunggu'}
                </span>
              </div>
              <h3 className="font-bold text-slate-900 mt-2">{item.keperluan}</h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Pemohon: <strong>{item.nama}</strong> • RT {item.rt} • {formatTanggal(item.createdAt)}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {isAdmin && item.status !== 'disetujui' && (
                <button
                  onClick={() => onUpdateStatus(item.id, 'disetujui')}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold"
                >
                  Setujui
                </button>
              )}
              <button
                onClick={() => setPreviewItem(item)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold"
              >
                <Printer className="w-3.5 h-3.5" /> Lihat & Cetak
              </button>
              {isAdmin && (
                <button
                  onClick={() => onDelete(item.id)}
                  className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal Pratinjau & Cetak Surat Resmi */}
      {previewItem && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden">
            <div className="px-6 py-3.5 border-b border-slate-200 flex items-center justify-between print:hidden">
              <h3 className="font-bold text-slate-900">Pratinjau Surat Pengantar</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold"
                >
                  <Printer className="w-4 h-4" /> Cetak / PDF
                </button>
                <button
                  onClick={() => setPreviewItem(null)}
                  className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-xl"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-8 overflow-y-auto text-slate-900 space-y-5 font-serif">
              <div className="text-center border-b-2 border-slate-900 pb-4">
                <p className="text-sm font-bold uppercase tracking-wide">
                  RUKUN TETANGGA {previewItem.rt} / RUKUN WARGA {settings.rwName.replace(/\D/g, '') || '09'}
                </p>
                <p className="text-base font-bold uppercase">
                  KELURAHAN {settings.kelurahan} - {settings.kota}
                </p>
                <p className="text-xs mt-1 text-slate-600">{settings.alamatBalai}</p>
              </div>

              <div className="text-center">
                <h4 className="font-bold underline uppercase text-base">SURAT PENGANTAR</h4>
                <p className="text-xs mt-0.5">Nomor: {previewItem.nomorSurat}</p>
              </div>

              <p className="text-sm leading-relaxed">
                Yang bertanda tangan di bawah ini Pengurus RT {previewItem.rt} / {settings.rwName},
                Kelurahan {settings.kelurahan}, {settings.kota}, dengan ini menerangkan bahwa:
              </p>

              <table className="w-full text-sm">
                <tbody>
                  <tr>
                    <td className="py-1 w-44">Nama Lengkap</td>
                    <td className="py-1">: <strong>{previewItem.nama}</strong></td>
                  </tr>
                  <tr>
                    <td className="py-1">NIK</td>
                    <td className="py-1">: {previewItem.nik}</td>
                  </tr>
                  <tr>
                    <td className="py-1">Tempat / Tgl Lahir</td>
                    <td className="py-1">: {previewItem.tempatTglLahir}</td>
                  </tr>
                  <tr>
                    <td className="py-1">Jenis Kelamin</td>
                    <td className="py-1">: {previewItem.jenisKelamin}</td>
                  </tr>
                  <tr>
                    <td className="py-1">Alamat</td>
                    <td className="py-1">: {previewItem.alamat}</td>
                  </tr>
                  <tr>
                    <td className="py-1">Keperluan</td>
                    <td className="py-1">: <strong>{previewItem.keperluan}</strong></td>
                  </tr>
                </tbody>
              </table>

              <p className="text-sm leading-relaxed">
                Demikian surat pengantar ini dibuat dengan sebenarnya untuk dapat dipergunakan
                sebagaimana mestinya.
              </p>

              <div className="flex justify-end pt-6">
                <div className="text-center text-sm">
                  <p>
                    {settings.kota}, {formatTanggal(previewItem.createdAt)}
                  </p>
                  <p className="mt-1">Mengetahui, Ketua {settings.rwName}</p>
                  <div className="h-16" />
                  <p className="font-bold underline">{ketuaRWName}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- HALAMAN LAPORAN KEUANGAN KAS MASUK & KELUAR + GRAFIK ---
function KeuanganView({ user, items, onAdd, onDelete }) {
  const [filterJenis, setFilterJenis] = useState('semua');
  const [showForm, setShowForm] = useState(false);

  const [tanggal, setTanggal] = useState(new Date().toISOString().slice(0, 10));
  const [jenis, setJenis] = useState('masuk');
  const [kategori, setKategori] = useState('Iuran Kas RT');
  const [keterangan, setKeterangan] = useState('');
  const [nominal, setNominal] = useState('');

  const isAdmin = user.role === 'admin';

  const summary = useMemo(() => {
    const totalMasuk = items
      .filter((i) => i.jenis === 'masuk')
      .reduce((acc, i) => acc + Number(i.nominal || 0), 0);
    const totalKeluar = items
      .filter((i) => i.jenis === 'keluar')
      .reduce((acc, i) => acc + Number(i.nominal || 0), 0);
    return { totalMasuk, totalKeluar, saldo: totalMasuk - totalKeluar };
  }, [items]);

  // Agregasi per bulan untuk grafik SVG
  const chartData = useMemo(() => {
    const map = {};
    items.forEach((i) => {
      const key = i.bulan || i.tanggal.slice(0, 7);
      if (!map[key]) map[key] = { label: key, masuk: 0, keluar: 0 };
      if (i.jenis === 'masuk') map[key].masuk += Number(i.nominal || 0);
      else map[key].keluar += Number(i.nominal || 0);
    });
    return Object.values(map);
  }, [items]);

  const maxVal = useMemo(() => {
    let m = 1000000;
    chartData.forEach((d) => {
      if (d.masuk > m) m = d.masuk;
      if (d.keluar > m) m = d.keluar;
    });
    return m;
  }, [chartData]);

  const filtered = useMemo(() => {
    if (filterJenis === 'semua') return items;
    return items.filter((i) => i.jenis === filterJenis);
  }, [items, filterJenis]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const angka = Number(nominal);
    if (!angka || angka <= 0) return;
    const bulanNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const d = new Date(tanggal + 'T00:00:00');
    const bulanLabel = `${bulanNames[d.getMonth()]} ${d.getFullYear()}`;
    onAdd({
      id: `keu-${Date.now()}`,
      tanggal,
      bulan: bulanLabel,
      jenis,
      kategori: kategori.trim() || 'Lainnya',
      keterangan: keterangan.trim() || '-',
      nominal: angka,
    });
    setKeterangan('');
    setNominal('');
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Laporan Kas & Keuangan</h2>
          <p className="text-sm text-slate-500 mt-1">
            Transparansi arus kas masuk & keluar beserta grafik perbandingan bulanan.
          </p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" />
            {showForm ? 'Tutup Form' : 'Catat Transaksi'}
          </button>
        )}
      </div>

      {/* Ringkasan Saldo */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-emerald-600" /> Total Pemasukan
          </p>
          <p className="text-xl font-bold text-emerald-700 mt-1.5">
            {formatRupiah(summary.totalMasuk)}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
            <TrendingDown className="w-4 h-4 text-rose-600" /> Total Pengeluaran
          </p>
          <p className="text-xl font-bold text-rose-600 mt-1.5">
            {formatRupiah(summary.totalKeluar)}
          </p>
        </div>
        <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
            <Wallet className="w-4 h-4 text-emerald-400" /> Saldo Kas Saat Ini
          </p>
          <p className="text-xl font-bold mt-1.5">{formatRupiah(summary.saldo)}</p>
        </div>
      </div>

      {/* Grafik Perbandingan Kas Masuk vs Keluar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="font-bold text-slate-900 text-sm">Grafik Kas Masuk vs Keluar</h3>
          <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> Kas Masuk
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-rose-500 inline-block" /> Kas Keluar
            </span>
          </div>
        </div>
        {chartData.length === 0 ? (
          <p className="text-sm text-slate-500 text-center py-8">Belum ada data grafik.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 items-end h-48 pt-6 border-b border-slate-200">
            {chartData.map((d) => (
              <div key={d.label} className="flex flex-col items-center h-full justify-end">
                <div className="flex items-end gap-2 w-full justify-center h-36">
                  <div
                    className="w-7 sm:w-9 bg-emerald-500 hover:bg-emerald-600 rounded-t-lg transition-all"
                    style={{ height: `${Math.max((d.masuk / maxVal) * 100, 4)}%` }}
                    title={`Masuk: ${formatRupiah(d.masuk)}`}
                  />
                  <div
                    className="w-7 sm:w-9 bg-rose-500 hover:bg-rose-600 rounded-t-lg transition-all"
                    style={{ height: `${Math.max((d.keluar / maxVal) * 100, 4)}%` }}
                    title={`Keluar: ${formatRupiah(d.keluar)}`}
                  />
                </div>
                <span className="text-[11px] font-semibold text-slate-600 mt-2">{d.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {isAdmin && showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-3.5"
        >
          <h3 className="md:col-span-2 font-semibold text-sm text-slate-800">
            Catat Transaksi Keuangan Baru
          </h3>
          <input
            type="date"
            required
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <select
            value={jenis}
            onChange={(e) => setJenis(e.target.value)}
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="masuk">Kas Masuk (Pemasukan)</option>
            <option value="keluar">Kas Keluar (Pengeluaran)</option>
          </select>
          <input
            required
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            placeholder="Kategori (cth: Iuran Kas, Kebersihan)"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            type="number"
            required
            min={1}
            value={nominal}
            onChange={(e) => setNominal(e.target.value)}
            placeholder="Nominal (Rp)"
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <input
            required
            value={keterangan}
            onChange={(e) => setKeterangan(e.target.value)}
            placeholder="Keterangan transaksi..."
            className="md:col-span-2 border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold"
            >
              Simpan Transaksi
            </button>
          </div>
        </form>
      )}

      {/* Filter & Riwayat Transaksi */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'semua', label: 'Semua Transaksi' },
            { id: 'masuk', label: 'Kas Masuk' },
            { id: 'keluar', label: 'Kas Keluar' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilterJenis(f.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                filterJenis === f.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 font-semibold">Tanggal</th>
                  <th className="px-4 py-3 font-semibold">Kategori</th>
                  <th className="px-4 py-3 font-semibold">Keterangan</th>
                  <th className="px-4 py-3 font-semibold text-right">Nominal</th>
                  {isAdmin && <th className="px-4 py-3 font-semibold text-center">Aksi</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3 whitespace-nowrap text-xs text-slate-600">
                      {item.tanggal}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap font-semibold text-slate-800">
                      {item.kategori}
                    </td>
                    <td className="px-4 py-3 text-slate-600 text-xs">{item.keterangan}</td>
                    <td
                      className={`px-4 py-3 text-right font-bold whitespace-nowrap ${
                        item.jenis === 'masuk' ? 'text-emerald-700' : 'text-rose-600'
                      }`}
                    >
                      {item.jenis === 'masuk' ? '+' : '-'} {formatRupiah(item.nominal)}
                    </td>
                    {isAdmin && (
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => onDelete(item.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}