# 🛒 ShopCatalog Pro

Aplikasi katalog produk berbasis React Native Expo yang mengambil data produk dari FakeStore API. Aplikasi ini memungkinkan pengguna melihat daftar produk, mencari produk, memfilter berdasarkan kategori, mengurutkan harga, dan melihat detail produk.

## 📌 API yang Digunakan

- **Nama API:** FakeStore API
- **Endpoint:** https://fakestoreapi.com/products
- **HTTP Method:** GET
- **Library:** Axios

API digunakan untuk mengambil data produk berupa nama, gambar, harga, kategori, deskripsi, dan rating.

## ✨ Fitur Aplikasi

### Level 1 – Fitur Wajib
- Mengambil data dari REST API menggunakan async/await.
- Menggunakan useEffect untuk mengambil data saat aplikasi dibuka.
- Menampilkan tiga kondisi UI:
  - Loading
  - Success
  - Error
- Menggunakan try/catch/finally.
- Menampilkan produk menggunakan FlatList.
- Menyediakan tombol coba lagi ketika terjadi error.

### Level 2 – Fitur Tambahan
- [x] Pull-to-refresh untuk memperbarui data produk.
- [x] Search produk berdasarkan nama atau kategori.
- [x] Filter produk berdasarkan kategori.
- [x] Detail produk melalui modal.
- [x] Sorting harga dari rendah ke tinggi dan sebaliknya.
- [x] Empty state ketika produk tidak ditemukan.

## 📸 Screenshot Aplikasi

### 1. Loading State
<img width="590" height="1280" alt="loading " src="https://github.com/user-attachments/assets/16d29b16-4dd0-4d05-91f7-4102c34e2a56" />

### 2. Success State
<img width="590" height="1280" alt="success " src="https://github.com/user-attachments/assets/51f08ba4-7048-4eb1-869c-8ef58040e277" />

### 3. Error State
<img width="590" height="1280" alt="error " src="https://github.com/user-attachments/assets/989bc089-f3e6-41cb-b96b-77ac97d172a2" />

## 🚀 Cara Menjalankan Aplikasi

### Persyaratan
- Node.js
- npm
- Visual Studio Code
- Expo Go pada HP

### Instalasi

1. Clone repository:

   ```bash
   git clone https://github.com/gladys-beep/shop-catalog.git
   ```

2. Masuk ke folder project:

   ```bash
   cd shop-catalog
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Jalankan aplikasi:

   ```bash
   npx expo start
   ```

5. Scan QR Code menggunakan aplikasi Expo Go.

## 🛠️ Tech Stack

- React Native
- Expo
- JavaScript
- Axios
- FakeStore API

## 🔗 Link Expo Snack

https://snack.expo.dev/@gladys_expo/shop-catalog

## Link Google Docs TP20
https://docs.google.com/document/d/1xeNCO5cYLUvfeJlO54nixXLVPVJGgTrB2XBOCbyRC24/edit?usp=sharing

## 👩‍💻 Informasi Pengembang

- **Nama:** Gladys Huang
- **NIM:** 253303620001
- **Project:** TP22 – ShopCatalog
