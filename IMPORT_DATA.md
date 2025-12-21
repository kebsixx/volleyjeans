# 🌱 Import Data Awal ke Sanity

Panduan untuk mengimport 10 produk sample ke Sanity secara otomatis.

## 📋 Prerequisites

1. Project Sanity sudah dibuat
2. Environment variables sudah diset di `.env.local`

## 🔑 Setup API Token

### 1. Dapatkan Sanity API Token

Buka browser dan kunjungi: https://sanity.io/manage

1. **Login** ke akun Sanity Anda
2. **Pilih project** Volley Jeans
3. Klik tab **"API"** di sidebar
4. Klik **"Tokens"**
5. Klik **"Add API token"**
6. Masukkan:
   - **Label**: `Seed Script Token`
   - **Permissions**: Pilih **"Editor"**
7. Klik **"Save"**
8. **Copy token** yang muncul (simpan baik-baik, hanya muncul sekali!)

### 2. Tambahkan Token ke .env.local

Buka file `.env.local` dan tambahkan:

```env
SANITY_API_TOKEN=your-token-here
```

Contoh lengkap `.env.local`:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=abc123xyz
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-12-20
SANITY_API_TOKEN=skxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

## 🚀 Cara Import Data

### 1. Install Dependencies

```bash
npm install
```

### 2. Jalankan Seed Script

```bash
npm run seed
```

Script akan:

- Download 10 gambar produk dari Unsplash
- Upload gambar ke Sanity CDN
- Membuat 10 product documents
- Menampilkan progress untuk setiap produk

### Output yang Diharapkan:

```
🌱 Starting to seed Sanity data...

[1/10] Processing: Classic Slim Fit Jeans
Downloading image for Classic Slim Fit Jeans...
Uploading image for Classic Slim Fit Jeans...
Creating document for Classic Slim Fit Jeans...
✅ Created: Classic Slim Fit Jeans (ID: draft-abc123)

[2/10] Processing: Urban Baggy Jeans
...

🎉 Seeding completed successfully!

📊 Total products created: 10

🚀 You can now view your products at:
   - Studio: http://localhost:3000/studio
   - Catalogue: http://localhost:3000/catalogue
```

## 📦 Data yang Di-import

Script akan membuat **10 produk** dengan detail lengkap:

1. **Classic Slim Fit Jeans** - $45
2. **Urban Baggy Jeans** - $50
3. **Vintage Wash Baggy Jeans** - $55
4. **Street Style Baggy Jeans** - $48
5. **Modern Baggy Jeans** - $52
6. **Premium Dark Wash Jeans** - $58
7. **Versatile Baggy Jeans** - $46
8. **Contemporary Baggy Jeans** - $49
9. **Summer Short Jeans** - $38
10. **Timeless Baggy Jeans** - $47

Setiap produk memiliki:

- ✅ Nama & Slug
- ✅ Harga
- ✅ Gambar (dari Unsplash)
- ✅ Deskripsi
- ✅ Pilihan Sizes
- ✅ Material
- ✅ Care Instructions (4-5 items)
- ✅ Features (6 items)
- ✅ Stock Status

## 🗑️ Menghapus Semua Produk

Jika ingin **reset** dan mulai dari awal:

```bash
npm run clear-products
```

Script akan:

1. Menampilkan list semua produk
2. Meminta konfirmasi
3. Menghapus semua produk dari Sanity

**⚠️ WARNING**: Proses ini tidak bisa di-undo!

## 🔧 Troubleshooting

### Error: SANITY_API_TOKEN not found

**Solusi**: Pastikan sudah menambahkan token ke `.env.local`

```env
SANITY_API_TOKEN=sk...
```

### Error: Project ID or Dataset not found

**Solusi**: Verify `.env.local` memiliki:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
```

### Error: Network timeout

**Solusi**:

1. Check koneksi internet
2. Coba jalankan ulang script
3. Script akan skip produk yang gagal

### Gambar tidak muncul di Studio

**Solusi**:

1. Tunggu beberapa detik untuk CDN processing
2. Refresh halaman Studio
3. Check di **"Assets"** tab apakah gambar ter-upload

### Products sudah ada

**Solusi**:

1. Jalankan `npm run clear-products` untuk hapus semua
2. Atau edit manual di Studio
3. Atau ubah data di `sanity/lib/seed-data.js`

## 📝 Customize Data

Untuk mengubah data yang di-import:

1. Edit file **`sanity/lib/seed-data.js`**
2. Ubah atau tambah produk sesuai kebutuhan
3. Jalankan ulang `npm run seed`

Contoh menambah produk baru:

```javascript
{
  _type: 'product',
  name: 'New Product Name',
  slug: {
    _type: 'slug',
    current: 'new-product-slug'
  },
  price: 60,
  description: 'Your description here',
  sizes: ['S', 'M', 'L', 'XL'],
  material: '100% Cotton',
  care: [
    'Wash instruction 1',
    'Wash instruction 2'
  ],
  features: [
    'Feature 1',
    'Feature 2'
  ],
  inStock: true,
  imageUrl: 'https://images.unsplash.com/your-image-url'
}
```

## ✅ Next Steps

Setelah import selesai:

1. **Check Studio**: http://localhost:3000/studio
   - Verify semua produk ter-create
   - Publish products jika masih draft

2. **Check Website**: http://localhost:3000/catalogue
   - Products harus muncul di catalogue
   - Test search functionality
   - Click product untuk lihat detail

3. **Edit Products**:
   - Buka Studio
   - Edit produk sesuai kebutuhan
   - Change images, prices, descriptions, etc.

## 🎉 Done!

Sekarang Anda punya 10 produk sample dan bisa langsung mulai customize!
