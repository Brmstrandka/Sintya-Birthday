# Birthday Surprise — README

## Struktur File
```
birthday/
├── index.html      ← Semua 3 halaman (login, tanggal, main)
├── style.css       ← Desain dark luxury
├── script.js       ← Semua logika (12 seksi terpisah)
├── images/         ← Buat folder ini, taruh foto di sini
│   ├── photo1.jpg  ← Foto 1 (tall, 2 baris)
│   ├── photo2.jpg  ← Foto 2
│   ├── photo3.jpg  ← Foto 3
│   ├── photo4.jpg  ← Foto 4 (wide, 2 kolom)
│   └── photo5.jpg  ← Foto 5
├── videos/         ← Buat folder ini, taruh video di sini
│   └── my-video.mp4
└── music/          ← Buat folder ini, taruh lagu di sini
    └── song.mp3
```

---

## Menambahkan Foto (Gallery)
Cukup buat folder `images/` dan tambahkan foto dengan nama:
- `photo1.jpg`, `photo2.jpg`, `photo3.jpg`, `photo4.jpg`, `photo5.jpg`

Foto akan muncul otomatis. Jika foto tidak ditemukan, placeholder akan tampil sebagai gantinya.

Ingin mengganti caption? Edit atribut `alt` dan teks di dalam `<div class="g-overlay"><p>...</p></div>` di `index.html`.

---

## Menambahkan Video
Ganti bagian `video-placeholder` di `index.html` dengan:
```html
<video src="videos/my-video.mp4" controls></video>
```

---

## Menambahkan Musik
Cukup taruh file lagu sebagai `music/song.mp3` — langsung berjalan.

Untuk mengganti nama lagu dan artis, edit di `index.html`:
```html
<p class="player-track">Nama Lagu</p>
<p class="player-artist">Nama Artis</p>
```

---

## Mengubah Nama / Tanggal
Edit di `script.js`:
- **Daftar nama yang diizinkan** → array `ALLOWED` (~baris 75)
- **Tanggal lahir** → `BIRTH_DAY` dan `BIRTH_MONTH` (~baris 150)
  - `BIRTH_MONTH` menggunakan format 0-indexed: 0=Januari, 3=April, dst.

---

## Mengubah Teks Surat
Edit di `index.html`, bagian `<!-- LETTER -->`:
- **Card Bahasa Indonesia** → `<div class="letter-glass letter-id reveal">`
- **Card Bahasa Inggris** → `<div class="letter-glass reveal">` (di bawahnya)
