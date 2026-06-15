# Tugas 7 — API Products dengan NestJS

## Struktur Project

```
src/
├── products/
│   ├── dto/
│   │   ├── create-product.dto.ts
│   │   └── update-product.dto.ts
│   ├── product.interface.ts
│   ├── products.controller.ts
│   ├── products.module.ts
│   └── products.service.ts
├── app.module.ts
└── main.ts
```

## Instalasi & Menjalankan

```bash
npm install
npm run start:dev   # development mode (auto-reload)
```

Server berjalan di: http://localhost:3000

## Semua Endpoint

| Method | Endpoint                    | Deskripsi                              |
|--------|-----------------------------|----------------------------------------|
| GET    | /products                   | Mendapatkan semua produk               |
| GET    | /products/:id               | Mendapatkan produk by ID (404 if not found) |
| POST   | /products                   | Menambah produk baru (id auto-increment) |
| PUT    | /products/:id               | Update produk (partial update)         |
| DELETE | /products/:id               | Hapus produk                           |
| GET    | /products/category/:category| Filter by kategori (tambahan)          |
| GET    | /products/available         | Filter stok>0 & isAvailable=true (tambahan) |

## Contoh Request

POST /products
```json
{
  "name": "Speaker",
  "price": 750000,
  "category": "Audio",
  "stock": 20,
  "isAvailable": true
}
```

PUT /products/2 (partial update)
```json
{ "price": 200000 }
```
