# Sanity CMS Setup Guide

## 🎯 Overview

Website Volley Jeans telah terintegrasi dengan Sanity CMS untuk manajemen produk yang mudah dan fleksibel.

## 📁 File Structure

```
sanity/
├── lib/
│   ├── client.js       # Sanity client configuration
│   ├── fetch.js        # Helper functions untuk fetch data
│   ├── queries.js      # GROQ queries
│   └── image.js        # Image URL builder
├── schemaTypes/
│   ├── product.js      # Schema definition untuk product
│   └── index.js        # Schema registry
├── env.js              # Environment variables
└── structure.js        # Studio structure configuration

app/
├── studio/[[...tool]]/
│   └── page.jsx        # Sanity Studio route
├── catalogue/
│   ├── page.jsx        # Product listing (integrated)
│   └── [id]/
│       └── page.jsx    # Product detail (integrated)
```

## 🚀 Setup Instructions

### 1. Environment Variables

Pastikan file `.env.local` berisi:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-12-20
```

### 2. Akses Sanity Studio

Buka browser dan akses:

```
http://localhost:3000/studio
```

### 3. Login ke Sanity

- Login menggunakan akun Sanity Anda
- Pilih project yang sesuai

## 📝 Product Schema

Product schema memiliki field berikut:

| Field       | Type    | Required | Description                       |
| ----------- | ------- | -------- | --------------------------------- |
| name        | string  | ✓        | Nama produk                       |
| slug        | slug    | ✓        | URL-friendly identifier           |
| price       | number  | ✓        | Harga produk                      |
| image       | image   | ✓        | Gambar produk utama               |
| description | text    | -        | Deskripsi produk                  |
| sizes       | array   | -        | Pilihan ukuran (S, M, L, XL, XXL) |
| material    | string  | -        | Material produk                   |
| care        | array   | -        | Instruksi perawatan               |
| features    | array   | -        | Fitur-fitur produk                |
| inStock     | boolean | -        | Status ketersediaan               |

## 🛠 Cara Menambahkan Product

1. **Buka Sanity Studio**
   - Akses `/studio` di browser
   - Klik "Product" di sidebar

2. **Create New Product**
   - Klik tombol "Create" atau "+"
   - Isi semua field yang diperlukan:
     - **Name**: Nama produk (contoh: "Slim Fit Jeans")
     - **Slug**: Klik "Generate" untuk auto-generate dari name
     - **Price**: Masukkan harga (contoh: 45)
     - **Image**: Upload gambar produk
     - **Description**: Deskripsi singkat produk
     - **Sizes**: Pilih ukuran yang tersedia
     - **Material**: Material produk (contoh: "100% Premium Cotton Denim")
     - **Care**: Tambahkan instruksi perawatan (array):
       - "Machine wash cold"
       - "Tumble dry low"
       - "Do not bleach"
     - **Features**: Tambahkan fitur (array):
       - "Comfortable fit"
       - "Durable construction"
       - "Classic 5-pocket design"
     - **In Stock**: Centang jika tersedia

3. **Publish**
   - Klik "Publish" untuk mempublikasi produk
   - Produk akan langsung muncul di website

## 🔍 Available Functions

### Fetch All Products

```javascript
import { getAllProducts } from "@/sanity/lib/fetch";

const products = await getAllProducts();
```

### Fetch Product by Slug

```javascript
import { getProductBySlug } from "@/sanity/lib/fetch";

const product = await getProductBySlug("slim-fit-jeans");
```

### Fetch Product by ID

```javascript
import { getProductById } from "@/sanity/lib/fetch";

const product = await getProductById("product-id-123");
```

### Search Products

```javascript
import { searchProducts } from "@/sanity/lib/fetch";

const results = await searchProducts("baggy");
```

### Convert Image URL

```javascript
import { urlFor } from "@/sanity/lib/fetch";

const imageUrl = urlFor(product.image).width(800).height(1000).url();
```

## 🎨 GROQ Queries

### Get All Products

```groq
*[_type == "product"] | order(_createdAt desc) {
  _id,
  name,
  slug,
  price,
  image,
  description,
  sizes,
  inStock
}
```

### Get Product by Slug

```groq
*[_type == "product" && slug.current == $slug][0] {
  _id,
  name,
  slug,
  price,
  image,
  description,
  sizes,
  material,
  care,
  features,
  inStock
}
```

### Search Products

```groq
*[_type == "product" && name match $searchTerm] | order(_createdAt desc) {
  _id,
  name,
  slug,
  price,
  image,
  description,
  sizes,
  inStock
}
```

## 📄 Pages Integration

### Catalogue Page (`/catalogue`)

- Fetch semua products dari Sanity
- Real-time search functionality
- Loading state saat fetch data
- Link ke detail page menggunakan slug

### Product Detail Page (`/catalogue/[slug]`)

- Fetch product by slug dari URL
- Dynamic size selection dari Sanity data
- Display material, care, dan features dari Sanity
- Fallback ke default data jika field kosong

## 🔄 Dynamic Routes

Route product detail menggunakan **slug** dari Sanity:

- Old: `/catalogue/1` (ID-based)
- New: `/catalogue/slim-fit-jeans` (slug-based)

## 🐛 Troubleshooting

### Products tidak muncul

1. Cek apakah ada products yang di-publish di Sanity Studio
2. Verify environment variables di `.env.local`
3. Cek browser console untuk error messages

### Image tidak muncul

1. Pastikan `cdn.sanity.io` sudah ditambahkan di `next.config.mjs`
2. Cek apakah image sudah di-upload di Sanity
3. Verify image URL dengan `urlFor()` function

### Slug not found

1. Pastikan slug sudah di-generate untuk setiap product
2. Cek URL di browser match dengan slug di Sanity
3. Publish product jika masih draft

## 📚 Resources

- [Sanity Documentation](https://www.sanity.io/docs)
- [GROQ Query Language](https://www.sanity.io/docs/groq)
- [Next.js + Sanity](https://www.sanity.io/docs/nextjs)
- [Sanity Studio](https://www.sanity.io/docs/sanity-studio)
