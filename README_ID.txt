HERCAST AI 8.2.1 - BACKEND VERCEL

Paket backend khusus Vercel Functions. Ini pengganti server Express/Render.
Letakkan isi paket ini di ROOT repository GitHub (bukan di dalam subfolder):
- api/chat.js
- api/health.js
- package.json
- vercel.json

File lama server.js boleh tetap ada tetapi tidak dipakai Vercel. package.json lama yang punya script start Express boleh diganti dengan package.json dari paket ini.

RAHASIA API KEY:
1. Di Vercel buka Project > Settings > Environment Variables.
2. Name: OPENROUTER_API_KEY
3. Value: API key OpenRouter milikmu.
4. Environment: Production (boleh juga Preview jika diperlukan).
5. Simpan lalu lakukan Redeploy.
Jangan upload API Key, file .env, atau screenshot yang menampilkan key. Jangan kirim key ke ChatGPT.

Opsional:
OPENROUTER_MODEL = openrouter/free

URL:
- URL backend yang dimasukkan ke aplikasi HERCAST: https://NAMA-PROJECT.vercel.app
- Tes server: https://NAMA-PROJECT.vercel.app/status
- Endpoint chat aplikasi: https://NAMA-PROJECT.vercel.app/chat
Rewrite di vercel.json meneruskan /status dan /chat ke Vercel Functions.

Catatan:
Paket ini adalah SOURCE BACKEND, bukan APK. Deploy dan uji endpoint sebelum menganggap AI Cloud tersambung. Model gratis OpenRouter bisa berubah ketersediaan dan memiliki batas penggunaan. Vercel Hobby tunduk pada batas dan ketentuan paket gratisnya.
