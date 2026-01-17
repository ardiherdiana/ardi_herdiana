# Ardi Herdiana - Personal Portfolio

Website portofolio pribadi modern yang dibangun dengan **React**, **TypeScript**, dan **Vite**. Project ini menampilkan keahlian, pengalaman kerja, dan proyek-proyek terbaru dengan antarmuka yang bersih, responsif, dan interaktif.

## ✨ Fitur Utama

-   **Modern UI/UX**: Desain premium dengan sentuhan Glassmorphism dan warna yang elegan.
-   **Interactive Background**: Animasi partikel (Constellation effect) yang ringan menggunakan **Native HTML5 Canvas API** (Zero dependency).
-   **Smooth Animations**:
    -   Scroll reveal animations (elemen muncul saat di-scroll).
    -   Hero image morphing effect.
    -   Project card hover effects dengan interaksi warna brand.
-   **Responsive Design**: Tampilan optimal di Desktop, Tablet, dan Mobile.
-   **Strict Typing**: Dibangun sepenuhnya dengan TypeScript untuk keandaalan kode.

## 🛠️ Tech Stack

-   **Framework**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: Native CSS (CSS Variables, Animations, Flexbox/Grid)
-   **Icons**:
    -   [Lucide React](https://lucide.dev/) (General UI icons)
    -   [React Icons](https://react-icons.github.io/react-icons/) (Brand/Tech logos)
-   **Animation**: Native CSS Transitions & Keyframes + Custom Hooks (`useScrollReveal`)

## 🚀 Cara Menjalankan

Ikuti langkah-langkah berikut untuk menjalankan project di komputer lokal Anda:

### 1. Clone Repository

```bash
git clone https://github.com/username/ardi-herdiana-portfolio.git
cd ardi_herdiana
```

### 2. Install Dependencies

Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/) (versi 16 atau lebih baru).

```bash
npm install
```

### 3. Jalankan Development Server

```bash
npm run dev
```

Akses website di `http://localhost:5173`.

### 4. Build untuk Production

Untuk membuat file statis yang siap di-deploy:

```bash
npm run build
```

File hasil build akan berada di folder `dist`.

## 📂 Struktur Project

```
src/
├── assets/          # Gambar dan aset statis (ardi.jpeg, dll)
├── components/      # Komponen React reusable
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── ParticleBackground.tsx
├── hooks/           # Custom hooks (useScrollReveal.ts)
├── App.tsx          # Komponen utama
├── index.css        # Global styles & CSS Variables
└── main.tsx         # Entry point
```

## 🎨 Log Perubahan Terbaru

-   **Migrasi ke Native Canvas**: Mengganti library `react-p5` dengan implementasi Canvas native untuk performa yang jauh lebih ringan.
-   **Project Cards**: Desain baru dengan animasi hover border-top berwarna sesuai brand framework.
-   **Mobile Optimization**: Penyesuaian padding agar konten lebih lega di layar kecil.

---

Dibuat dengan ❤️ oleh **Ardi Herdiana**
