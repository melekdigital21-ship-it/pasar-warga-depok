PASAR WARGA DEPOK - TOKO BERKAH LIMO (CLOUDFLARE PAGES)

Isi ZIP:
- index.html (Katalog + Keranjang + Supabase + CS AI Gemini via /api/cs-chat + Estimasi Ongkir Ojol)
- functions/api/cs-chat.js (Cloudflare Pages Function untuk CS AI Gemini)

Cara Upload ke Cloudflare Pages:
1. Ekstrak file ZIP ini atau hubungkan folder ke repository GitHub lalu deploy lewat Cloudflare Pages.
2. Setelah proyek dibuat, buka Settings -> Variables and Secrets.
3. Tambahkan variabel bertipe Secret:
   - Key: GEMINI_API_KEY
   - Value: API Key dari Google AI Studio Anda
4. Lakukan Redeploy agar fungsi /api/cs-chat aktif.
5. Buka halaman katalog -> klik tombol Supabase di header untuk mengisi SUPABASE_URL dan SUPABASE_ANON_KEY.
