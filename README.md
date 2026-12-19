🏘️ Ruang Warga Connect v2

Aplikasi web sistem informasi dan layanan warga berbasis React + Vite + Tailwind CSS untuk membantu pengelolaan administrasi RT/RW secara modern, transparan, dan mudah diakses lewat HP maupun komputer.

✨ Fitur Utama

Pengumuman Warga: Publikasi informasi resmi terbaru dari pengurus RW/RT.

Pengaduan Warga: Pelaporan kendala lingkungan/fasilitas lengkap dengan status (Menunggu, Diproses, Selesai).

Setoran Kas RT: Rekapitulasi pembayaran iuran kas warga per RT.

Laporan Keuangan & Grafik: Pencatatan kas masuk & keluar dengan saldo otomatis dan grafik perbandingan bulanan.

Surat Pengantar RT/RW Otomatis: Pengajuan surat pengantar (Domisili, KTP, SKCK, dll.) yang siap dicetak / simpan PDF dengan nama Ketua RW dinamis dari data pengurus.

Data Warga: Manajemen biodata penduduk, No. KK, NIK (dengan fitur sensor privasi untuk akun warga), serta ekspor ke CSV.

Jadwal & Absensi Ronda Malam: Pengaturan jadwal jaga pos kamling dan pencatatan kehadiran petugas.

Data Pengurus RW/RT: Struktur organisasi lengkap dengan tombol kontak WhatsApp langsung.

Peta Wilayah RW: Integrasi peta interaktif (OpenStreetMap) untuk titik lokasi fasilitas umum, keamanan, dan ibadah.

Mode Gelap & Pengaturan Aplikasi: Kustomisasi nama aplikasi, logo, identitas wilayah, dan cadangan data.

🚀 Cara Menjalankan di Komputer Lokal

Pastikan Node.js sudah terinstall.

Masuk ke folder proyek dan install paket:

npm install


Jalankan server lokal:

npm run dev


Buka alamat yang muncul di browser (biasanya http://localhost:5173).

🔐 Akun Demo Bawaan

Admin: admin@rw09.com / password123

Warga: warga@rw09.com / password123

(Tersedia juga tombol login cepat Demo Admin & Demo Warga di halaman utama).

🛠️ Teknologi yang Digunakan

Frontend: React.js & Vite

Styling: Tailwind CSS

Ikon: Lucide React

Peta: OpenStreetMap Embed

Penyimpanan: LocalStorage Browser (siap dikembangkan ke Firebase/Supabase)

📄 Catatan & Ketentuan Penggunaan

Aplikasi ini masih menggunakan penyimpanan lokal (LocalStorage) di masing-masing perangkat browser. Data yang diinput pada satu perangkat belum tersinkronisasi secara otomatis ke perangkat lain hingga diintegrasikan dengan database online.

Dibuat dengan ❤️ untuk pelayanan warga yang lebih baik.
