# Dr. Zeb Riaz — client data

Source of truth for every fact on the site. Collected 2026-11-12 from the user's message and the three flyers in `docs/client-assets/flyers/`.
Anything marked **To confirm** is unclear or conflicting in the sources and must not ship as fact until the client confirms it.

## Identity

| Field | Value |
|---|---|
| Name (English) | Dr. Zeb Riaz |
| Name (Urdu) | ڈاکٹر زیب ریاض (flyers also use "لیڈی ڈاکٹر زیب ریاض") |
| Title | Consultant Gynaecologist & Obstetrician (Urdu flyers: کنسلٹنٹ گائناکالوجسٹ) |
| Role | **Owner and CEO, Dua Hospital, Multan.** Say this strongly, as authority. |
| Works at | **Dua Hospital only.** No other clinic or hospital. |

## Qualifications (Latin script in both languages)

1. **MBBS** — Army Medical College, Rawalpindi
2. **FCPS (Obstetrics & Gynaecology)** — College of Physicians & Surgeons Pakistan
3. **MRCOG (UK)** — Member of the Royal College of Obstetricians & Gynaecologists, UK
4. **Infertility training** — Australian Infertility IVF and Genetics (flyer wording: "Infertility Specialist (Australian Infertility IVF and Genetics)"). **To confirm:** exact name of the course or fellowship and how to word it.

## Services (from the flyers)

| English | Urdu (as on flyers) |
|---|---|
| Female infertility | زنانہ بانجھ پن |
| Male infertility / low sperm count | مردانہ بانجھ پن · مردانہ جراثیم کی کمی |
| Infertility treatment with medicines | بانجھ پن کا علاج بذریعہ ادویات |
| IUI and IVF (under expert supervision) | IUI اور IVF کی سہولت ماہرین شعبہ کی نگرانی میں |
| Period pain | ماہواری میں درد |
| Irregular periods | ماہواری کی بے قاعدگی |
| Uterine prolapse (weak uterus) | بچہ دانی میں سستی |
| Normal delivery and C-section | نارمل ڈیلیوری اور سی سیکشن / آپریشن |
| Pregnancy complications | حمل کی پیچیدگیاں |
| Leucorrhoea (vaginal discharge) | لیکوریا |
| Urine infection (UTI) | پیشاب کا انفیکشن |

Website additions agreed in design (not on flyers, **to confirm** she offers them): breast health checks (Pink October), PCOS, menopause.

**Do not reuse flyer claims** such as "Multan's best gynaecologist" or "permanent cure" (مستقل حل). Dua's voice rules forbid superlatives and guarantees of cure.

## Clinic

| Field | Value |
|---|---|
| Name | Dua Hospital (older flyers say "Dua Clinic") |
| Address | Pearl Plaza, Sher Shah Road, near Shell Pump, opposite Taunsa Street, Garden Town, Multan (client correction 2026-12-14; replaced "First floor, Bank Plaza") |
| Address (Urdu, flyer) | دعا کلینک، بینک پلازہ کی پہلی منزل، نزد شیل پیٹرول پمپ، گارڈن ٹاؤن بالمقابل تونسہ سٹریٹ شیر شاہ روڈ، ملتان |
| Days | Monday – Saturday. **Closed Sunday** (ناغہ بروز اتوار) |
| Winter timings | **5:00 PM – 9:00 PM** |
| Summer timings | **6:00 PM – 10:00 PM** |
| Season switch dates | **To confirm.** Which dates does winter start and end? (Proposal: winter = 1 Nov – 31 Mar.) |

The flyers show older timings (6–10, 7–9:30, 7–10 PM). The user's timings above replace them.

**Confirmed 2026-12-14:** the address is Pearl Plaza (not Bank Plaza). Still useful: a Google Maps link or coordinates, so Directions opens the exact pin. The Urdu flyer line above still says بینک پلازہ and is kept only as the original source.

## Contact

| Field | Value |
|---|---|
| Appointments / WhatsApp | 0314 7122944 → `WHATSAPP_NUMBER = '923147122944'`. Bookings are WhatsApp only on this number (client update 2026-12-06; replaced 0335 8028888). |
| **To confirm** | Is this number on WhatsApp, and is it hers or the hospital front desk? |

## Photos (`docs/client-assets/photos/`)

| File | Best use |
|---|---|
| `zeb-coat-cutout-white.jpg` | Hero portrait (white coat, clean cut-out) |
| `zeb-headshot-white-square.jpg` | Avatars, WhatsApp chat demo, final CTA, social |
| `zeb-coat-arms-crossed.jpg` | About section (authority pose) |
| `zeb-coat-beige-wall.jpg` | Alternate hero / Open Graph image |
| `zeb-coat-balcony.jpg` | Alternate About image |
| `zeb-casual-blue-suit.jpg` | Not for the main site (casual); possible "CEO" or social use, with her approval |

## Not on the site (decided)

- No Pink October strip above the header. Breast health stays a service card; campaign treatment to be designed inside the page.
- No phone "Call" buttons; booking is WhatsApp only (same as Dr. Hasan Aziz).

## Social accounts (supplied 2026-11-13)

Shown in the footer (Dr. Zeb under the WhatsApp button, Dua Hospital under its clinic entry, which also shows its logo and a link to https://duahospital.pk) and in the JSON-LD `sameAs`. Source: `SOCIALS` in `lib/content.ts`.

| | Dr. Zeb Riaz | Dua Hospital |
|---|---|---|
| Facebook | https://www.facebook.com/drzebriaz | https://www.facebook.com/duahospitalmultan |
| Instagram | https://www.instagram.com/drzebriaz/ | https://www.instagram.com/duahospitalmultan/ |
| YouTube | https://www.youtube.com/@drzebriaz | https://www.youtube.com/@duahospitalmultan |
| TikTok | https://www.tiktok.com/@drzebriaz | https://www.tiktok.com/@duahospitalmultan |

## Domain (confirmed 2026-11-14)

`drzebriaz.com` is the production domain (`SITE_URL` in `lib/site.ts`). Both `drzebriaz.com` and `www.drzebriaz.com` are added to the Vercel project `dr-zeb-riaz`. DNS is at the registrar (Hostinger parking nameservers): point `drzebriaz.com` with `A 76.76.21.21` and `www` with `CNAME cname.vercel-dns.com`.

## Leave (client, 2026-12-25)

Dr. Zeb is on leave from 24 December 2026 to 10 January 2027 and remains available for online consultations. Dates: `LEAVE` in `lib/campaign.ts`; copy: `leave` in `lib/content.ts`. The notice (styled as on Dr Hasan's site) and the leave status appear client-side (Pakistan time) only during those dates. For a later leave, change the dates and the dates written in the copy.
