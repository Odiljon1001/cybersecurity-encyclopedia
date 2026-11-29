# Encyclopedia of Cybersecurity

Kiberxavfsizlik bo‘yicha talabalar uchun o‘zbek tilidagi o‘quv qo‘llanma: 226 ta mavzu (hujumlar, kriptografiya, protokollar «oddiy tilda», firewall, himoya vositalari, asoslar, standartlar), 151 ta atama, OSI va TCP/IP simulyatori (qatlamlar, inkapsulyatsiya, sarlavhalar, NAT, ARP, test) va 12 ta animatsion amaliy mashq va 11 ta kripto laboratoriya (Sezar/Vijiner, XOR, SHA-256, RSA 10 bosqich, Diffie–Hellman, elliptik egri chiziqlar va b.).

**Stack:** React 18 · TypeScript (strict, `any` yo‘q) · Vite · Tailwind CSS · Radix Dialog (shadcn uslubidagi UI) · Zustand · React Router (HashRouter) · lucide-react · Framer Motion · Vitest + React Testing Library.

## O‘rnatish va ishga tushirish

Node.js 20+ kerak.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Buyruq | Vazifa |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Ma’lumotni generatsiya qiladi, tip tekshiradi, production build |
| `npm run preview` | Build’ni lokal ko‘rish |
| `npm test` | Barcha testlar (bir marta) |
| `npm run test:watch` | Testlar watch rejimida |
| `npm run lint` / `npm run format` | ESLint / Prettier |
| `npm run typecheck` | `tsc` tekshiruvi |
| `npm run data` | `legacy/data.js`, `legacy/protocols.json`, `legacy/network-data.js` dan `src/data/*.generated.json` ni qayta yaratadi |

## Env o‘zgaruvchilari

`.env.example` ni `.env` ga nusxalang. Faqat bitta ixtiyoriy o‘zgaruvchi bor: `VITE_SITE_URL`. Maxfiy kalitlar yo‘q va kerak ham emas (backend yo‘q).

## Struktura

```
src/
  components/{ui,layout,common}   UI primitivlar, qobiq/navigatsiya, umumiy komponentlar
  features/{home,entries,osi,labs,glossary,profile}   sahifalar (lazy)
  features/crypto/   kripto laboratoriyalar (kalkulyatorlar: calculators/)
  features/osi/      OSI/TCP-IP simulyatori (6 tab: qatlamlar, inkapsulyatsiya, sarlavhalar, NAT, ARP, test)
  lib/        sof mantiq: qidiruv, XP, validatsiya, PBKDF2, profil, SVG tekshiruvi, cryptoMath
  store/      zustand: auth, toast, theme
  data/       kontent (JSON), bo‘limlar, darajalar, mashq sxemalari
  test/       setup va yordamchilar
scripts/build-data.mjs   eski data.js → JSON (ID noyobligi, SVG allowlist tekshiruvi)
```

## Dizayn izohi

- **Ranglar:** neytral och/qora fon, indigo urg‘u; har bo‘limning o‘z urg‘u rangi (`data-section`). Barcha ranglar CSS tokenlari (HSL), light/dark uchun alohida; matn kontrasti WCAG AA.
- **Tipografiya/radius:** Inter/tizim shrifti, 6/8/12 px radius, ikki soya (`card`, `pop`).
- **UX:** mobil — pastki navigatsiya + «Bo‘limlar» oynasi; desktop — yuqori tab. Qidiruv/filtr/saralash URL’da (havolani ulashish mumkin). Mavzuda breadcrumb va oldingi/keyingi. Barcha tugmalar kamida 44 px. `prefers-reduced-motion` hurmat qilinadi.
- **Holatlar:** skeleton (lazy sahifalar), bo‘sh holat, xato chegarasi (ErrorBoundary), toast, tasdiqlash dialogi, inline validatsiya.
- **Foydalanish yo‘li:** profil yaratish 1 forma; mavzu → «o‘qildi» 2 klik; mashq → javob 2 klik.

## Cheklovlar (ochiq aytilgan)

1. **Backend yo‘q.** Hisoblar va progress faqat shu brauzerning `localStorage`ida. Boshqa qurilma/brauzerda ko‘rinmaydi; brauzer ma’lumotlari tozalansa, yo‘qoladi.
2. **Parol xeshlash haqiqiy xavfsizlik emas.** Parol PBKDF2-SHA256 + salt bilan xeshlanadi, lekin xesh ham shu brauzerda turadi: qurilmaga kirish imkoni bor odam uni ko‘ra oladi. Bu faqat talaba progressini ajratish uchun; haqiqiy autentifikatsiya server talab qiladi.
3. Faqat «talaba» roli; admin paneli va kontentni tahrirlash yo‘q (kontent `legacy/data.js` orqali yangilanadi).
4. Interfeys faqat o‘zbek tilida.
5. Kripto laboratoriyalar o‘quv maqsadida: kichik sonlar, «darslik» RSA (padding yo‘q), A8 faqat Q = d·G (imzo yo‘q), A9 — zanjir namunasi (haqiqiy sertifikat tekshirilmaydi). Faktorizatsiya 10¹² gacha.
6. XP: mavzu +10 (belgi olib tashlansa qaytariladi), mashq +50 (bir marta), OSI testi +50 (70% dan yuqori, bir marta).
7. Tarmoq simulyatori namunaviy qiymatlar (IP, MAC, port) bilan ishlaydi: haqiqiy trafikni tahlil qilmaydi. Sarlavha baytlari/qiymatlari o‘quv misoli.
8. Xavfsizlik: React matnni avtomatik escape qiladi; `dangerouslySetInnerHTML` faqat build vaqtida allowlist bilan tekshirilgan vosita logotiplari uchun (qo‘shimcha runtime tekshiruvi bilan).

## Testlar

`npm test` — sof mantiq (qidiruv, XP, validatsiya, xeshlash, profil, SVG xavfsizligi, kontent yaxlitligi) va komponent/oqim testlari (bo‘lim qidiruvi, mavzu o‘qish, ro‘yxatdan o‘tish → chiqish → kirish, mashq XP, ConfirmDialog, ErrorBoundary, lug‘at).

## Qo‘shimcha imkoniyatlar (3-bosqich)

- **Hodisa stsenariylari** (`/hodisa`): 12 ta SOC/DFIR vaziyati, variantlar aralashtiriladi, har variantga izoh; birinchi to‘g‘ri javobga +50 XP.
- **Kod namunalari** (`/kod`): 6 ta o‘quv namuna, nusxalash tugmasi.
- **Global qidiruv**: `Ctrl/Cmd+K` yoki sarlavhadagi tugma; mavzu, atama, mashq, hodisa, kod, sahifalar bo‘yicha.
- **Saqlangan mavzular** (`/saqlangan`): yer belgilari brauzerda (`localStorage`) saqlanadi.
- **Progressni eksport/import** (Profil): JSON fayl. Importda faqat ma’lum identifikatorlar qabul qilinadi, XP fayldan o‘qilmaydi, qayta hisoblanadi.
- **Yutuq varaqasi** (`/sertifikat`): chop etish uchun sahifa.

### Cheklovlar
- Import faqat **qo‘shadi** (mavjud progress o‘chmaydi); XP `max(joriy, qayta hisoblangan)`.
- Yutuq varaqasi **norasmiy**: ma’lumot brauzerda, tekshiruv kodi yo‘q, soxtalashtirish mumkin. Diplom emas.
- Yer belgilari va progress faqat shu qurilmada; qurilmalar orasida o‘tkazish qo‘lda (eksport/import).
- Kod namunalari o‘quv uchun; firewall/server sozlamalarini avval sinov muhitida tekshiring.

## GitHub Pages'ga joylash (demo)

1. GitHub'da repozitoriy yarating va loyihani `main` shoxiga yuklang (`node_modules` va `dist` ni yuklamang; `.gitignore` bor).
2. Repozitoriy **Settings → Pages → Source: GitHub Actions** ni tanlang.
3. Har `push` da `.github/workflows/deploy.yml` tiplarni va testlarni tekshirib, saytni quradi va e’lon qiladi. Manzil: `https://<login>.github.io/<repo>/`.
4. Marshrutlar `#/` (HashRouter) bilan ishlaydi, shuning uchun sahifani yangilash 404 bermaydi.
Eslatma: ma’lumotlar (profil, progress) har bir foydalanuvchining o‘z brauzerida saqlanadi, serverda hech narsa yo‘q.

## Kontentni tahrirlash (backend siz)

Ma’lumotlar bazasi yo‘q. Mavzularni o‘zgartirish, qo‘shish va yashirish **`content/overrides.json`** orqali bajariladi; `npm run data` (va `npm run build`) uni asosiy ma’lumotga qo‘llaydi va qat’iy tekshiradi (noma’lum ID, ruxsat etilmagan maydon, bo‘sh nom, band ID bo‘lsa build to‘xtaydi va barcha xatolarni ko‘rsatadi).

```json
{
  "version": 1,
  "edit": { "emotet": { "tas": "Yangi tavsif", "re": "" } },
  "add":  [ { "id": "yangi-mavzu", "section": "proto", "n": "Nomi", "ta": "Qisqa tavsif", "yr": "2020" } ],
  "hide": [ "eski-mavzu-id" ]
}
```

- `edit`: faqat berilgan maydonlar almashadi; bo‘sh satr (`""`) ixtiyoriy maydonni o‘chiradi.
- `add`: yangi mavzu; `id` — `a-z`, `0-9`, `-`; `section` — `atk | crypt | proto | fw | tl | fund | std`; `n` va `ta` majburiy.
- `hide`: mavzuni saytdan olib tashlaydi.
- Logotiplar (SVG) bu orqali o‘zgarmaydi: xavfsizlik uchun.

**Qulay yo‘l:** saytdagi `/#/admin` sahifasi (menyuda yo‘q) shu faylni formada tayyorlab beradi. U **faqat sizning brauzeringizda** qoralama saqlaydi, saytni hammaga o‘zgartirmaydi. Natijani `content/overrides.json` ga qo‘yib, GitHub’ga yuklang: Actions saytni qayta quradi. Avval mavjud faylni «Mavjud faylni yuklash» orqali oching, aks holda eski tahrirlar qoralamada bo‘lmaydi.

Cheklov: muharrir faqat mavzularni tahrirlaydi; atamalar, mashqlar, stsenariylar va kod namunalari hali `legacy/` fayllarida tahrirlanadi.
"# cybersecurity-encyclopedia" 
