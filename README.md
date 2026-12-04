# 🛒 KasirKu — Aplikasi Kasir Digital

**KasirKu** adalah aplikasi kasir digital berbasis mobile yang dibuat menggunakan React Native dan Expo. Aplikasi ini membantu pengguna mengelola produk, melakukan pemesanan, mencatat pembayaran, dan melihat riwayat transaksi.

## ✨ Fitur Aplikasi

- **Login dan Register** — Halaman masuk dan pendaftaran pengguna.
- **Manajemen Kategori** — Menambahkan dan mengelola kategori produk.
- **Manajemen Produk** — Menambah, mengedit, dan menghapus produk beserta harga dan stok.
- **Pemesanan Produk** — Memilih produk berdasarkan kategori dan menentukan jumlah pesanan.
- **Keranjang** — Melihat, mengubah jumlah, dan menghapus pesanan.
- **Pembayaran Tunai** — Menyelesaikan transaksi dengan metode tunai.
- **Pembayaran QRIS** — Simulasi alur pembayaran QRIS dan pengambilan foto bukti pembayaran.
- **Riwayat Transaksi** — Melihat transaksi yang sudah tersimpan.

## 🛠️ Teknologi yang Digunakan

- React Native
- Expo
- TypeScript
- Expo Router
- AsyncStorage
- Expo Image Picker
- Expo File System

## 📋 Persiapan Sebelum Menjalankan Aplikasi

Pastikan laptop sudah memiliki:

1. **Node.js** — https://nodejs.org/
2. **Git** — https://git-scm.com/
3. **Visual Studio Code** — https://code.visualstudio.com/
4. **Expo Go** — Instal melalui App Store atau Google Play pada HP.

## 🚀 Cara Menjalankan Aplikasi

Ikuti langkah-langkah berikut secara berurutan.

### 1. Clone Repository

Buka terminal atau CMD, kemudian jalankan:

```bash
git clone https://github.com/ssopiislam/KasirKu.git
```

### 2. Masuk ke Folder Project

```bash
cd KasirKu
```

### 3. Buka Project di VS Code

```bash
code .
```

Jika perintah `code .` tidak bisa digunakan, buka VS Code secara manual, lalu pilih **File → Open Folder** dan pilih folder KasirKu.

### 4. Install Dependencies

Buka terminal di VS Code dengan memilih **Terminal → New Terminal**.

Kemudian jalankan:

```bash
npm install
```

Tunggu sampai proses instalasi selesai.

### 5. Jalankan Aplikasi

Ketik perintah:

```bash
npx expo start
```

Tunggu sampai Expo menampilkan QR Code di terminal.

### 6. Buka Aplikasi di HP

1. Pastikan laptop dan HP terhubung ke jaringan Wi-Fi yang sama.
2. Buka aplikasi Expo Go di HP.
3. Scan QR Code yang muncul di terminal VS Code.
4. Tunggu proses loading sampai aplikasi KasirKu terbuka.

**Catatan:** Jika koneksi LAN bermasalah, hentikan server dengan `Ctrl + C`, kemudian jalankan:

```bash
npx expo start --tunnel
```

Scan QR Code yang baru muncul.

## 📱 Alur Penggunaan Aplikasi

1. Buka aplikasi KasirKu.
2. Login atau lakukan pendaftaran.
3. Masuk ke halaman Beranda.
4. Tambahkan kategori melalui menu Kategori.
5. Tambahkan produk melalui menu Produk.
6. Pilih produk berdasarkan kategori.
7. Masukkan produk ke Keranjang.
8. Pilih metode pembayaran Tunai atau QRIS.
9. Selesaikan proses pembayaran.
10. Lihat transaksi yang sudah tersimpan melalui Riwayat Transaksi.

## ⚠️ Catatan Penting

- Data kategori, produk, keranjang, dan transaksi disimpan menggunakan AsyncStorage pada perangkat.
- Data yang tersimpan bersifat lokal dan tidak otomatis tersinkronisasi antarperangkat.
- QRIS pada versi ini masih berupa tampilan contoh atau simulasi, bukan sistem pembayaran QRIS sungguhan.
- Foto bukti pembayaran QRIS disimpan pada penyimpanan aplikasi.

## 👩‍💻 Developer

**Nama Project:** KasirKu  
**Platform:** Mobile Application  
**Repository:** https://github.com/ssopiislam/KasirKu

---

Terima kasih sudah mengunjungi repository KasirKu! 💚

3. Upload README terbaru ke GitHub
Setelah file disimpan (Ctrl + S), buka terminal VS Code dan jalankan:
git add README.md
git commit -m "Add project documentation"
git push
