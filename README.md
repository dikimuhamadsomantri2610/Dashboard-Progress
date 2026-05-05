# 📦 YOGYA DCG — EPS GBG Dashboard

Dashboard monitoring real-time progress picking warehouse YOGYA DCG EPS GBG.
Dibangun dengan **Next.js 14** (frontend) + **Express.js** (backend) + **Oracle Database**.

---

## 🏗️ Arsitektur

```
dashboard-progress/
├── frontend/          # Next.js 14 + TypeScript + Tailwind (Neobrutalism)
├── backend/           # Express.js + TypeScript + OracleDB (MVC)
├── .gitignore
└── README.md
```

---

## 🚀 Cara Install & Menjalankan

### Prasyarat

- Node.js v18+ (`node --version`)
- npm v9+
- Oracle Instant Client (untuk koneksi DB di production)
- Akses ke Oracle DB `192.168.156.5:1521` service `epsgdg`

---

### 1. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Salin file environment
cp .env.example .env

# Edit .env sesuai kebutuhan (pastikan kredensial Oracle benar)
# ORACLE_USER, ORACLE_PASSWORD, ORACLE_HOST, ORACLE_PORT, ORACLE_SERVICE

# Jalankan dalam mode development
npm run dev
```

Backend akan berjalan di: **http://localhost:5000**

**Endpoints:**
| Method | URL | Keterangan |
|--------|-----|------------|
| GET | `/api/health` | Health check |
| GET | `/api/dashboard/summary` | PO CAR, Alokasi, Service Level, waktu picking |
| GET | `/api/dashboard/progress` | Tabel progress container |
| GET | `/api/dashboard/play` | Gelombang picking (CEKPLAY_TAB) |
| GET | `/api/dashboard/containers` | Jumlah container pending/error/hold |

---

### 2. Setup Frontend

```bash
cd frontend

# Install dependencies (sudah otomatis saat create-next-app)
npm install

# Salin file environment
cp .env.local.example .env.local

# Jalankan dalam mode development
npm run dev
```

Frontend akan berjalan di: **http://localhost:3000**

---

### 3. Jalankan Keduanya Sekaligus

Buka **dua terminal terpisah**:

**Terminal 1 (Backend):**
```bash
cd backend && npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend && npm run dev
```

---

## 📁 Struktur Folder

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts       # Koneksi Oracle (oracledb)
│   ├── controllers/
│   │   └── dashboardController.ts  # Request handlers
│   ├── routes/
│   │   └── dashboardRoutes.ts      # Route definitions
│   ├── services/
│   │   └── dashboardService.ts     # Business logic & SQL queries
│   └── index.ts              # Entry point Express server
├── .env.example
├── package.json
└── tsconfig.json

frontend/
├── app/
│   ├── globals.css           # Neobrutalism design system CSS
│   ├── layout.tsx            # Root layout (font, metadata)
│   └── page.tsx              # Homepage (menggantikan index.php)
├── components/
│   ├── Navbar.tsx            # Top navigation + refresh controls
│   ├── SummaryBar.tsx        # Stats PO CAR, Picking, Alokasi
│   ├── MetricCard.tsx        # Waktu Picking & Service Level cards
│   ├── ProgressTable.tsx     # Tabel progress container
│   └── PlaySection.tsx       # Gelombang CEKPLAY (play 1-10)
├── lib/
│   └── api.ts                # Fetch client ke backend API
├── types/
│   └── dashboard.ts          # TypeScript interfaces
├── .env.local.example
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🎨 Design System

Menggunakan pendekatan **Neobrutalism**:
- **Font**: Space Grotesk (bold, tegas)
- **Border**: 2–4px solid black
- **Shadow**: 4–6px offset solid black
- **Warna**: Kuning `#FFD700`, Lime `#CCFF00`, Teal `#00B4D8`, Oranye `#FF6B35`
- **Background**: Dark mode (`#0d0d0d`)

---

## 🗄️ Oracle Database

Koneksi menggunakan library `oracledb` v6 dalam **Thin mode** (tanpa Instant Client).
Untuk Thick mode (performa lebih baik), uncomment `oracledb.initOracleClient()` di `backend/src/config/database.ts`.

**Tabel yang digunakan:**
- `REPORT_SUMMARY_ALL_STORE_DAY` — Summary PO CAR harian
- `REPORT_SUMMARY_ALL_STORE_BK3` — Summary Alokasi
- `PTL_PICK_DETAIL` — Detail picking (waktu start/finish)
- `PTL_PICK_HEADER` — Header container picking
- `CSV_ODL_TAB` — ODL container
- `progress_tmp` — Tabel progress container (diisi oleh stored proc `dashboard3`)
- `CEKPLAY_TAB` — Data gelombang picking
- `ERR_LOCATION_PICK` — Error lokasi picking
- `WOH_HDR_LOG` — Log on hold

---

## 📝 Catatan Pengembangan

- Frontend menampilkan **data mock** otomatis jika backend tidak tersedia
- Auto-refresh setiap **100 detik** (sama dengan PHP `meta refresh`)
- Semua SQL query dari PHP di-refactor ke `dashboardService.ts` dengan `async/await`
- Credential database harus disimpan di `.env` (tidak di-commit ke git)
