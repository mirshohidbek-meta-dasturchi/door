# EshikArt — eshiklar internet-do‘koni

HTML, CSS, JavaScript va Vercel Serverless Functions asosidagi katalog, savatcha va Telegram buyurtma integratsiyasi.

## ZIP tarkibi
- `index.html` — sahifa va modal oynalar
- `css/` — asosiy va responsive stillar
- `js/products.js` — ZIP ichidan olingan 27 ta rasmga mos mahsulot katalogi
- `js/cart.js` — LocalStorage savatchasi
- `js/language.js` — UZ lotin, UZ kirill, RU, EN tarjimalari
- `js/theme.js` — dark/light rejim
- `api/order.js` — buyurtmani Telegram botga yuborish
- `api/register.js` — Supabase Auth orqali server tomonda ro‘yxatdan o‘tkazish
- `assets/images/` — siz yuborgan 27 ta original eshik fotosurati (WebP optimallashtirilgan)

## Ishga tushirish
1. Node.js LTS o‘rnating.
2. Loyihani oching va terminalda `npm install` bajaring.
3. `npm install -g vercel` bilan Vercel CLI o‘rnating.
4. `vercel dev` buyrug‘i bilan ishga tushiring. Oddiy `file://` orqali ochmang: API endpointlar ishlashi uchun Vercel dev server kerak.

## Telegram bot sozlash
1. Telegram'da BotFather orqali bot yarating va token oling.
2. Bot bilan chatni ochib `/start` yuboring.
3. Chat ID olish uchun bot token bilan `https://api.telegram.org/bot<TOKEN>/getUpdates` manzilini tekshiring. Guruh uchun botni guruhga qo‘shib, guruhda xabar yozing; guruh ID odatda manfiy bo‘ladi.
4. Vercel Dashboard → Project → Settings → Environment Variables bo‘limiga o'ting.
5. Quyidagi ikkita o‘zgaruvchini alohida qo‘shing:
   - `TELEGRAM_BOT_TOKEN` = BotFather bergan maxfiy token
   - `TELEGRAM_CHAT_ID` = buyurtmalar keladigan shaxsiy yoki guruh chat ID
6. Production, Preview va Development muhitlarini kerakli tarzda belgilang.
7. Save qiling va yangi deployment yarating (Redeploy).

**Muhim:** tokenni `index.html`, `js/` fayllari yoki GitHub repository ichiga yozmang. `.env` faylni GitHub'ga yuklamang. Token faqat `process.env.TELEGRAM_BOT_TOKEN` orqali serverda o‘qiladi. Bot sizga xabar yuborishi uchun bot chatida `/start` yuborilgan bo‘lishi kerak.

## Supabase orqali haqiqiy registratsiya
Registratsiya formasi faqat ko‘rinish uchun emas: u `/api/register` endpointiga murojaat qiladi. Ishlashi uchun:
1. Supabase'da loyiha yarating.
2. Project Settings → API bo‘limidan Project URL va `service_role` secret key oling.
3. Vercel Environment Variables ichiga `SUPABASE_URL` va `SUPABASE_SERVICE_ROLE_KEY` qo‘shing.
4. Redeploy qiling.

`service_role` kalitini hech qachon brauzerga chiqarmang yoki GitHub'ga yubormang. Email kiritilmasa, namuna sifatida telefon raqamidan ichki email identifikatori yaratiladi; email bilan ro‘yxatdan o‘tish va parolni tiklash oqimini to‘liq yo‘lga qo‘yish uchun haqiqiy email talab qilish tavsiya etiladi.

## GitHub → Vercel deploy
1. GitHub'da yangi repository yarating.
2. EshikArt papkasidagi fayllarni repository'ga yuklang (`.env` yuklanmasin).
3. Vercel'ga kiring → Add New → Project.
4. GitHub repository'ni import qiling.
5. Framework Preset: Other. Build Command bo‘sh qoldirilishi mumkin; Output Directory `.`.
6. Deploy qiling.
7. Yuqoridagi Environment Variables'ni kiriting va Redeploy qiling.
8. Sayt URL'ini ochib, katalog, til, tema, savatcha va buyurtma yuborishni tekshiring.

## Netlify'ga moslashtirish
Netlify Functions `api/*.js` Vercel handler formatini bevosita ishlatmaydi. Netlify uchun `netlify/functions/order.mjs` kabi `export default async (request, context) => new Response(...)` formatida function yozib, frontend URL'ini `/.netlify/functions/order` ga almashtirish kerak. Environment Variables nomlari o‘sha хэвича qoladi. Ushbu ZIP Vercel uchun tayyorlangan.

## Mahsulotlarni o‘zgartirish
`js/products.js` ichidagi `PRODUCTS` ro‘yxatida har bir mahsulotning `name`, `description`, `price`, `material`, `color`, `size`, `category` qiymatlarini o‘zgartiring. Narxlar hozircha demo qiymatlar (UZS), sotuvdan oldin haqiqiy narxlar bilan almashtiring.

## Brend ma'lumotlarini yangilash
`index.html` ichidagi aloqa qismida telefon, Telegram, Instagram va manzilni o‘zingizning haqiqiy ma'lumotlaringizga almashtiring. Hozirgi telefon va ijtimoiy tarmoq manzillari namuna sifatida qoldirilgan.

## Sinov ro‘yxati
- [ ] `vercel dev` orqali ochiladi
- [ ] 27 ta rasm yuklanadi
- [ ] Qidiruv va kategoriyalar filtri
- [ ] 4 til va tilni saqlash
- [ ] Dark/light rejim va saqlash
- [ ] Savatcha, miqdor, o‘chirish, qayta yuklanganda saqlanish
- [ ] `/api/order` Telegramga buyurtma yuboradi (environment variables sozlangach)
- [ ] `/api/register` Supabase Auth hisobini yaratadi (Supabase sozlangach)
- [ ] Mobil ko‘rinish

## Narx va tavsiflar haqida
Rasmlar ko‘rinishiga qarab mahsulot nomlari va qisqa tavsiflar tuzildi. Material, o‘lcham va narxlarning bir qismi katalogni namoyish qilish uchun namunaviy qiymatlardir; ishlab chiqaruvchi/sotuvchi tomonidan tasdiqlanishi kerak.


## Yangilangan bo‘limlar
- `Biz haqimizda` bo‘limi kengaytirildi: eshik tanlash, materiallar, o‘lcham, dizayn, furnitura, yetkazish, montaj, parvarish, kafolat va buyurtma jarayonlari haqida taxminan 3 000 so‘zli qo‘llanma mavjud.
- Navbar va footer ichidagi `Biz haqimizda` havolalari `#about` bo‘limiga olib boradi.
- `Mijozlar fikri` bo‘limida xaridor ism, 1–5 yulduzli baho va sharh qoldira oladi.
- Sharhlar hozircha faqat foydalanuvchining shu brauzeridagi `localStorage` da saqlanadi. Boshqa qurilmalarga uzatish va moderatsiya uchun alohida server bazasi/API ulash zarur. Saytda soxta mijoz sharhlari ko‘rsatilmaydi.
- `js/main.js` sintaksisi `node --check` bilan tekshirildi.
