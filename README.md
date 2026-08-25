# MovieData API

MovieData API adalah platform SaaS REST API Provider sederhana yang menyediakan akses katalog data film terstruktur bagi para pengembang (developer) melalui autentikasi API Key.

## Fitur Utama
- **Role-Based Authentication:** JWT Authentication untuk Admin dan Developer/User.
- **Admin Management:** Management data master Genre dan katalog Movie.
- **Developer Portal:** Dashboard pembuatan dan pencabutan API Key unik (`movieapi_xxx`).
- **Secure Public REST API:** Endpoint film publik dilindungi oleh middleware API Key.
- **Rich Data Features:** Pagination, Filtering berdasarkan genre/tahun/rating, dan Search.

## Tech Stack
- Express.js (Node.js)
- PostgreSQL (Supabase)
- JSON Web Token (JWT) & bcryptjs
- Native Crypto API

## Panduan Instalasi Lokal

1. Clone repository dan install dependensi:
   ```bash
   git clone <url-repository-kamu>
   cd MovieAPI
   npm install