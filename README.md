# Ujianly

Landing page statis untuk bimbingan persiapan IELTS dan SAT.

## Fitur

- Hero yang menjelaskan kategori dan audiens secara langsung.
- Perbandingan program IELTS dan SAT.
- Tautan pilihan program yang mengisi field tes pada formulir konsultasi.
- Alur diagnosis, latihan terarah, dan evaluasi.
- FAQ interaktif berbasis elemen native `<details>`.
- Menu mobile dan formulir dengan validasi serta pesan error yang dapat diakses.

## Pratinjau lokal

Buka `index.html` di browser, atau jalankan server statis dari folder ini:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Validasi

```bash
node --check script.js
python3 scripts/validate_html.py
```

CI menjalankan kedua perintah di atas. Validator HTML memeriksa anchor, file lokal, ID duplikat, target label, `aria-controls`, dan field yang menjadi tujuan `data-choice-set`.

## Struktur

- `index.html`: markup landing page.
- `styles.css`: token desain, layout responsif, dan motion.
- `script.js`: menu mobile, validasi formulir, dan pilihan program.
- `scripts/validate_html.py`: validasi referensi HTML.
- `.taste-skill/copy.md`: catatan copy dan voice untuk pemeriksaan anti-slop.

## Formulir

Formulir saat ini memakai `mailto:hello@ujianly.example` sebagai stand-in. Ganti dengan endpoint dan alamat penerima yang nyata sebelum produksi. Jangan menampilkan pesan sukses tanpa pengiriman yang benar-benar terjadi.

## Catatan desain

Copy, heading, jarak, dan interaksi mengikuti panduan anti-slop untuk halaman service. Catatan fakta, voice card, dan draft tersedia di `.taste-skill/copy.md`.
