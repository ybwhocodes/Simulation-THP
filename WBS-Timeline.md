# WBS & Timeline Proyek Pembuatan Konsep Aplikasi Simulasi Payroll

**Tanggal Dokumen:** 2026-08-19  
**Penyusun:** PROJEXA (IT Project Manager & PMO)  
**Status Proyek:** Active  

---

## 1. Lingkup Proyek & Deliverables

Proyek ini bertujuan membangun aplikasi simulasi payroll interaktif berbasis web untuk memodelkan struktur kompensasi *Take Home Pay* (THP) menggunakan metodologi **Watson Job Evaluation V2 Option A (Expanded)**. Aplikasi mengintegrasikan 10 parameter evaluasi pekerjaan Watson, 5 faktor kompleksitas divisi (*Division Complexity Index* - DCI), aturan progression proficiency A-E dengan *intentional overlap*, serta batas ceiling *hard-cap* struktural.

---

## 2. Work Breakdown Structure (WBS)

```
1. INISIALISASI PROYEK & DATABASE (WP1)
   ├── 1.1 Penyusunan Skema Database SQLite (payroll.db) [Owner: NEXORA]
   │     ├── 1.1.1 Struktur tabel master (factors, bands, proficiency, division, params)
   │     └── 1.1.2 Set aturan integritas data & cascading delete
   ├── 1.2 Pembuatan Script Seeding Data Awal (init-db.js) [Owner: NEXORA]
   │     ├── 1.2.1 Seeding 10 Watson Job Factors & bobot
   │     ├── 1.2.2 Seeding Career Bands (Option A: D1-D6 dengan D6: 425-500)
   │     ├── 1.2.3 Seeding data awal 4 divisi (Net Infra, IT, NOC, CX) & DCI weights
   │     └── 1.2.4 Reset auto-increment sequence untuk konsistensi ID
   └── 1.3 Pembuatan Script Self-Check (self-check.js) [Owner: NEXORA]

2. DEVELOPMENT BACKEND (WP2)
   ├── 2.1 Pembangunan Server Express (server.js) [Owner: NEXORA]
   ├── 2.2 API Parameter Kompensasi (/api/parameters) [Owner: NEXORA]
   │     ├── 2.2.1 Endpoint GET untuk parameter aktif
   │     └── 2.2.2 Endpoint POST untuk pembaruan parameter dinamis
   ├── 2.3 API Simulasi Payroll (/api/simulate) [Owner: NEXORA]
   │     ├── 2.3.1 Perhitungan Job Point (10 Watson Factors)
   │     ├── 2.3.2 Penentuan Career Band dinamis
   │     ├── 2.3.3 Kalkulasi Division Multiplier berbasis DCI
   │     └── 2.3.4 Kalkulasi nominal THP (Min, Mid, Max) per sublevel A-E
   └── 2.4 Penerapan Logika Dynamic Progression Factor [Owner: NEXORA]

3. DEVELOPMENT FRONTEND (WP3)
   ├── 3.1 Integrasi layout & library Tailwind CSS [Owner: NEXORA]
   ├── 3.2 Form Evaluasi & Input Parameter (index.html) [Owner: NEXORA]
   │     ├── 3.2.1 Form input 10 Watson Factors (level 1-5)
   │     ├── 3.2.2 Form edit global parameters (UMK, Anchor, Step, Overlap, Ceiling)
   │     └── 3.2.3 Seleksi Divisi dinamis untuk integrasi Division Multiplier
   ├── 3.3 Visualisasi Hasil & Tabel Range THP (app.js) [Owner: NEXORA]
   │     ├── 3.3.1 Kartu ringkasan hasil kalkulasi (Job Point, Band, Anchor, Multiplier)
   │     ├── 3.3.2 Tabel progression range THP (A-E)
   │     └── 3.3.3 Dashboard indikator validasi formula
   └── 3.4 Mekanisme Live Update/Real-time Simulation [Owner: NEXORA]

4. TESTING & UAT (WP4)
   ├── 4.1 Validasi Formula & Logika Perhitungan [Owner: QUALORA]
   │     ├── 4.1.1 Uji formula Division Multiplier & Base Anchor
   │     └── 4.1.2 Uji dynamic progression step & overlap % (Min B < Max A)
   ├── 4.2 Uji Validasi Ceiling Cap Safeguard [Owner: QUALORA]
   │     └── 4.2.1 Verifikasi limit ceiling (Rp15.000.000) pada simulasi nilai ekstrem
   ├── 4.3 Uji Integritas Database & Skenario Reset [Owner: QUALORA]
   │     └── 4.3.1 Verifikasi script init-db.js terhadap reset sequence ID
   └── 4.4 Penyusunan Test Report & Dokumen UAT [Owner: QUALORA]
```

---

## 3. Target Timeline & Milestone Agen

*Catatan: Tanggal hari ini adalah **19 Agustus 2026**. Proyek dilaksanakan secara paralel untuk efisiensi.*

### 3.1 Jadwal Implementasi

| ID WBS | Task / Aktivitas | Durasi | Target Mulai | Target Selesai | Status | Owner |
| --- | --- | --- | --- | --- | --- | --- |
| **WP1** | **Inisialisasi Proyek & DB** | **1 Hari** | **19 Agu 2026** | **19 Agu 2026** | **Done** | **NEXORA** |
| 1.1 | Skema SQLite | 0.5 Hari | 19 Agu 2026 | 19 Agu 2026 | Done | NEXORA |
| 1.2 | Script Seed (`init-db.js`) | 0.5 Hari | 19 Agu 2026 | 19 Agu 2026 | Done | NEXORA |
| 1.3 | Self-Check Engine | 0.5 Hari | 19 Agu 2026 | 19 Agu 2026 | Done | NEXORA |
| **WP2** | **Development Backend** | **2 Hari** | **19 Agu 2026** | **20 Agu 2026** | **Done** | **NEXORA** |
| 2.1 | Server Setup & Route | 0.5 Hari | 19 Agu 2026 | 19 Agu 2026 | Done | NEXORA |
| 2.2 | API Parameters | 0.5 Hari | 19 Agu 2026 | 20 Agu 2026 | Done | NEXORA |
| 2.3 | API Simulate Logic | 1 Hari | 20 Agu 2026 | 20 Agu 2026 | Done | NEXORA |
| 2.4 | Dynamic Step Calculation | 0.5 Hari | 20 Agu 2026 | 20 Agu 2026 | Done | NEXORA |
| **WP3** | **Development Frontend** | **2 Hari** | **20 Agu 2026** | **21 Agu 2026** | **Done** | **NEXORA** |
| 3.1 | UI Layout Tailwind | 0.5 Hari | 20 Agu 2026 | 21 Agu 2026 | Done | NEXORA |
| 3.2 | Form Input & Param Edit | 0.5 Hari | 21 Agu 2026 | 21 Agu 2026 | Done | NEXORA |
| 3.3 | Result Cards & Range Table | 0.5 Hari | 21 Agu 2026 | 21 Agu 2026 | Done | NEXORA |
| 3.4 | Integration Live Engine | 0.5 Hari | 21 Agu 2026 | 21 Agu 2026 | Done | NEXORA |
| **WP4** | **Testing & UAT** | **1 Hari** | **21 Agu 2026** | **22 Agu 2026** | **Active** | **QUALORA** |
| 4.1 | Verifikasi Formula & Overlap | 0.5 Hari | 21 Agu 2026 | 22 Agu 2026 | Done | QUALORA |
| 4.2 | Verifikasi Ceiling Safeguard | 0.2 Hari | 22 Agu 2026 | 22 Agu 2026 | Done | QUALORA |
| 4.3 | Verifikasi Seeding & DB Reset | 0.2 Hari | 22 Agu 2026 | 22 Agu 2026 | Done | QUALORA |
| 4.4 | Finalisasi Laporan QA | 0.3 Hari | 22 Agu 2026 | 22 Agu 2026 | Active | QUALORA |

### 3.2 Target Milestone

1. **Milestone 1: Database Baseline & Seeding Complete** (19 Agustus 2026)  
   *Target Agen:* **NEXORA**  
   *Kriteria Keberhasilan:* Database `payroll.db` terbentuk bersih, skema Option A Expanded siap pakai, reset auto-increment terimplementasi, dan data 4 divisi ter-seed secara presisi.
   
2. **Milestone 2: Backend API & Rule Engine Functional** (20 Agustus 2026)  
   *Target Agen:* **NEXORA**  
   *Kriteria Keberhasilan:* API `/api/simulate` dan `/api/parameters` sukses merespons data dinamis, integrasi dynamic progression factor aktif (tidak hardcoded).

3. **Milestone 3: UI Frontend & Live Simulator Integration Complete** (21 Agustus 2026)  
   *Target Agen:* **NEXORA**  
   *Kriteria Keberhasilan:* Halaman web `index.html` dapat dimuat, live simulator merespons perubahan input Watson factors/parameter global secara instan, validasi visual berjalan normal.

4. **Milestone 4: QA Sign-off & System Acceptance** (22 Agustus 2026)  
   *Target Agen:* **QUALORA**  
   *Kriteria Keberhasilan:* `self-check.js` sukses dijalankan, laporan uji dirilis dengan hasil PASS 100%, seluruh formula dan batas ceiling Rp15.000.000 divalidasi kebenarannya.

---

## 4. Rencana Kontrol Kualitas & Mitigasi Risiko

- **Risiko Ketidaksesuaian Formula**: Adanya deviasi antara hasil kalkulasi excel dan sistem.  
  *Mitigasi:* Menggunakan file pembanding `self-check.js` sebagai pre-flight test run di tingkat backend sebelum deployment.
- **Risiko Parameter Statis**: Perubahan step/overlap di GUI tidak mengubah perhitungan backend.  
  *Mitigasi:* Modifikasi code backend secara dinamis membaca request atau state parameter dari database ter-update (selesai diimplementasi).
- **Risiko Limitasi Rentang Skala (Ceiling)**: Nilai level ekstrem memicu luapan data di atas struktur perusahaan.  
  *Mitigasi:* Penerapan fungsi constraint cap di tingkat kalkulasi server (hard-capped di Rp15.000.000).
