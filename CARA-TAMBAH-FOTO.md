# PANDUAN MENAMBAHKAN FOTO

## 📁 Struktur Folder Foto

```
client/
└── public/
    └── images/
        ├── cakes/          # Foto produk kue
        ├── hero/           # Foto untuk slider utama
        ├── gallery/        # Foto untuk halaman gallery
        └── about/          # Foto untuk halaman about
```

## 🎂 CARA MENAMBAHKAN FOTO PRODUK KUE

### Langkah 1: Siapkan Foto Kue
- Simpan foto kue di folder: `client/public/images/cakes/`
- Nama file contoh: `strawberry-cake.jpg`, `pink-cake.jpg`, dll
- Format: JPG, PNG, WEBP
- Ukuran rekomendasi: 500x500px atau 800x800px (square/kotak)

### Langkah 2: Edit File Data Kue
Buka file: `client/src/data/cakes.js`

```javascript
export const cakes = {
  bestSellers: [
    {
      id: 1,
      name: "Strawberry Dream Cake",
      price: "Rp150.000",
      description: "Fresh strawberries with creamy vanilla frosting",
      image: "/images/cakes/strawberry-cake.jpg",  // ← GANTI PATH INI
      isBestSeller: true,
    },
    {
      id: 2,
      name: "Pink Velvet Cake",
      price: "Rp180.000",
      description: "Soft pink velvet with cream cheese frosting",
      image: "/images/cakes/pink-cake.jpg",  // ← GANTI PATH INI
      isBestSeller: true,
    },
  ],
  // ... dst
}
```

### Contoh Lengkap Menambah Produk Baru:
```javascript
{
  id: 10,
  name: "Chocolate Lava Cake",
  price: "Rp200.000",
  description: "Rich chocolate with molten center",
  image: "/images/cakes/chocolate-lava.jpg",  // Nama file foto
  isBestSeller: false,
}
```

---

## 🖼️ CARA MENAMBAHKAN FOTO HERO SLIDER

### Langkah 1: Simpan Foto
Taruh foto di: `client/public/images/hero/`
- Nama: `hero1.jpg`, `hero2.jpg`, `hero3.jpg`
- Ukuran: 1920x1080px (landscape/horizontal)

### Langkah 2: Edit Hero Slider
Buka file: `client/src/components/home/HeroSlider.jsx`

Cari bagian `slides` dan ganti:
```javascript
const slides = [
  {
    id: 1,
    title: "Sweet Moments Start Here",
    subtitle: "Delicious handmade cakes for every celebration",
    image: "/images/hero/hero1.jpg",  // ← GANTI INI
    cta: "View Menu"
  },
  {
    id: 2,
    title: "Custom Cakes For You",
    subtitle: "Tell us your dream cake, we'll make it real",
    image: "/images/hero/hero2.jpg",  // ← GANTI INI
    cta: "Order Now"
  },
]
```

---

## 📸 CARA MENAMBAHKAN FOTO GALLERY

### Langkah 1: Simpan Foto
Taruh foto di: `client/public/images/gallery/`
- Nama: `gallery1.jpg`, `gallery2.jpg`, dst
- Ukuran: 800x800px (square/kotak)

### Langkah 2: Edit Gallery
Buka file: `client/src/pages/Gallery.jsx`

Cari `galleryImages` dan ganti:
```javascript
const galleryImages = [
  { 
    id: 1, 
    src: '/images/gallery/gallery1.jpg',  // ← GANTI INI
    category: 'Wedding' 
  },
  { 
    id: 2, 
    src: '/images/gallery/gallery2.jpg',  // ← GANTI INI
    category: 'Birthday' 
  },
  // Tambah lebih banyak foto
]
```

---

## 🏪 CARA MENAMBAHKAN FOTO ABOUT PAGE

### Langkah 1: Simpan Foto Toko
Taruh foto di: `client/public/images/about/`
- Nama: `store.jpg` atau `team.jpg`
- Ukuran: 800x600px (landscape)

### Langkah 2: Edit About Page
Buka file: `client/src/pages/About.jsx`

Cari bagian `<img` dan ganti:
```javascript
<img
  src="/images/about/store.jpg"  // ← GANTI INI
  alt="Yumnin Cake Store"
  className="w-full h-auto"
/>
```

---

## ✅ TIPS PENTING

1. **Nama File:** Gunakan huruf kecil, tanpa spasi
   - ✅ `chocolate-cake.jpg`
   - ❌ `Chocolate Cake.jpg`

2. **Ukuran File:** Kompres foto agar tidak terlalu besar
   - Maksimal 500KB per foto
   - Gunakan tools: tinypng.com atau squoosh.app

3. **Path Foto:** Selalu awali dengan `/images/`
   - ✅ `/images/cakes/strawberry.jpg`
   - ❌ `images/cakes/strawberry.jpg`

4. **Format:** Gunakan JPG untuk foto, PNG untuk logo
   - JPG: Untuk foto produk, hero, gallery
   - PNG: Untuk logo atau gambar dengan background transparan

---

## 🚀 CHECKLIST SETELAH TAMBAH FOTO

- [ ] Foto sudah disimpan di folder `public/images/`
- [ ] Path foto di file data sudah benar
- [ ] Nama file tidak ada spasi
- [ ] Ukuran foto sudah dikompres
- [ ] Refresh browser (Ctrl + F5)

---

## 📝 CONTOH LENGKAP: TAMBAH 1 PRODUK BARU

1. **Simpan foto:** `client/public/images/cakes/tiramisu-cake.jpg`

2. **Buka:** `client/src/data/cakes.js`

3. **Tambahkan di array `bestSellers` atau `sweetTreats`:**
```javascript
{
  id: 11,
  name: "Tiramisu Cake",
  price: "Rp170.000",
  description: "Italian classic with coffee and mascarpone",
  image: "/images/cakes/tiramisu-cake.jpg",
  isBestSeller: true,
}
```

4. **Save file dan refresh browser**

---

## ❓ TROUBLESHOOTING

**Foto tidak muncul?**
- Cek path foto sudah benar
- Cek nama file sama dengan di folder
- Refresh browser dengan Ctrl + F5
- Cek console browser (F12) untuk error

**Foto terlalu besar/kecil?**
- Edit CSS di komponen terkait
- Atau resize foto sebelum upload

---

Selamat mencoba! 🎉
