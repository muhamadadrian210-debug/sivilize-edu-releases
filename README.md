# Sivilize Edu Pro (Open-Core Public Edition & Official APK Distribution)

Repositori publik resmi **Sivilize Edu Pro** dari **PT Sivilize Corp Indonesia** (NIB `0207260103661`, NPWP `1000 0000 1032 4212`).

Repositori ini menggunakan arsitektur **Enterprise Open-Core**:
- **Public Layer (Tersedia di Repo Ini)**: Kontrak tipe data akademik dasar, skema inti standar sekolah, dokumentasi integrasi, `llms.txt`, serta distribusi resmi 3 file instalasi Android Native (`.apk`).
- **Proprietary Closed-Source Core (Dirahasiakan di Private Production Engine)**: Seluruh algoritma pembeda utama (Radar GPS Smart Pickup 3D, Validasi OTP Ojek Online Satpam, Gate Pass Berjenjang, CBT Anti-Curang, Mesin Auto-Parser Dapodik & e-Rapor P5, Aegis Honeypot Deception Firewall, SurgeShield Singleflight Engine, dan source code Dart Flutter) disimpan secara tertutup sebagai Hak Kekayaan Intelektual PT Sivilize Corp Indonesia.

- **Portal Live & Demo Interaktif**: https://sivilize-edu.vercel.app
- **Pusat Unduhan Resmi**: https://sivilize-edu.vercel.app/download
- **Rincian Tarif Flat Sekolah (Sinkron Dana BOS)**: https://sivilize-edu.vercel.app/harga
- **Situs Korporat Induk**: https://sivilizecorp.com

---

## Unduh Resmi 3 Aplikasi Android Native (.apk)

Seluruh paket instalasi di bawah disajikan langsung melalui GitHub Releases CDN resmi dan dapat beralih antara **Mode Server Live** maupun **Mode Simulasi Demo**:

| Aplikasi | Peran Pengguna | Link Unduh Langsung (.apk) |
| :--- | :--- | :--- |
| **Sivilize Siswa** | Pelajar (Presensi QR Offline-Ready, Jadwal, CBT, Nilai) | [Unduh sivilize-siswa.apk](https://github.com/muhamadadrian210-debug/sivilize-edu-releases/releases/latest/download/sivilize-siswa.apk) |
| **Sivilize Orang Tua** | Wali Murid (Monitoring Kehadiran, SPP, GPS & OTP Penjemputan) | [Unduh sivilize-ortu.apk](https://github.com/muhamadadrian210-debug/sivilize-edu-releases/releases/latest/download/sivilize-ortu.apk) |
| **Sivilize Staf & Guru** | Guru, Satpam, Frontdesk, HRD, Kepala Sekolah | [Unduh sivilize-staff.apk](https://github.com/muhamadadrian210-debug/sivilize-edu-releases/releases/latest/download/sivilize-staff.apk) |

> Pengguna iPhone / iPad (iOS) dapat mengakses antarmuka PWA Offline-First langsung di https://sivilize-edu.vercel.app/download.

---

## Matriks Arsitektur Open-Core vs Proprietary Core

| Modul Sistem | Status Ketersediaan Kode | Keterangan |
| :--- | :--- | :--- |
| Kontrak Tipe Akademik Dasar (`src/open-core`) | **Public (Open-Core)** | Tipe standar Tahun Ajaran, Rombel, Jadwal, dan Presensi dasar |
| Skema Akademik Dasar (`prisma/schema.public.prisma`) | **Public (6 Tabel Dasar)** | Struktur referensi multi-tenant dasar |
| Paket Binary Android (`Releases/*.apk`) | **Public Binary** | 3 APK siap pasang untuk sekolah mitra & uji coba |
| Radar GPS Smart Pickup 3D & Geofencing | **Closed-Source (Private)** | Mesin telemetri penjemputan real-time & estimasi jarak gerbang |
| Validasi OTP Ojek Online & Verifikasi Foto Satpam | **Closed-Source (Private)** | Protokol serah-terima siswa khusus penjemput pihak ketiga |
| Konsol Audio Lobi Frontdesk & Gate Pass Berjenjang | **Closed-Source (Private)** | Alur izin keluar siswa 3 lapis (Wali Kelas, Orang Tua, Satpam) |
| CBT Anti-Cheat Kiosk & Early-Warning Akademik | **Closed-Source (Private)** | Deteksi pelanggaran layar ujian & skor risiko siswa |
| Auto-Parser Excel Dapodik & Generator e-Rapor P5 | **Closed-Source (Private)** | Sinkronisasi format Kemendikbud & cetak PDF Kurikulum Merdeka |
| Aegis Honeypot Firewall & SurgeShield 100M Engine | **Closed-Source (Private)** | Pertahanan siber aktif, singleflight coalescing, & isolasi RBAC |
| Source Code Mobile (`mobile_flutter/`) & 85+ Tabel Penuh | **Closed-Source (Private)** | Kode sumber aplikasi native & skema finansial/HRD penuh |

---

## Skema Biaya Resmi (Flat Per Sekolah, Tanpa Pajak Per Siswa)

- **Biaya Setup Awal & Migrasi Dapodik**: `Rp 2.500.000` (sekali bayar di awal kontrak)
- **Paket Semester (6 Bulan)**: `Rp 3.500.000 / semester` (flat 1 sekolah penuh, sinkron pencairan Dana BOS Reguler)
- **Paket Tahun Ajaran (12 Bulan)**: `Rp 6.000.000 / tahun` (hemat Rp 1.000.000 per tahun, setara Rp 500.000/bulan flat 1 sekolah)
- **Lisensi Dedicated Server Yayasan (Multi-Kampus)**: `Rp 24.500.000` (infrastruktur terisolasi khusus yayasan besar)

---

## Kontak & Lisensi Komersial

Hak Cipta Terlindungi Undang-Undang. Dikembangkan dan dioperasikan oleh **PT Sivilize Corp Indonesia** (Kota Kupang, Nusa Tenggara Timur).
- Website: https://sivilizecorp.com
- WhatsApp Bisnis: +62 813-3821-9957
