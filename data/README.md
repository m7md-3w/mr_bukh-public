# Site data

Everything the website lists comes from the CSV files in this folder. Edit them in Excel, LibreOffice or Google Sheets, save as **CSV (UTF-8)**, and the site picks up the change on the next build (or instantly while `npm run dev` is running).

Keep the first row (the column names) exactly as it is. Empty rows are ignored.

## menu.csv

| Column | Meaning |
|---|---|
| `id` | Unique short name for the dish, e.g. `main-1`. Also the photo file name (see below). |
| `categoryEn`, `categoryAr` | Category shown as a filter button. Dishes with the same `categoryEn` are grouped. |
| `nameEn`, `nameAr` | Dish name. |
| `descEn`, `descAr` | Short description. |
| `price` | A number (`12`) or a range (`40-48`), in riyals. |
| `featured` | `yes` puts the dish in the short preview shown before "Show the full menu". |

## branches.csv

| Column | Meaning |
|---|---|
| `id` | Unique short name for the branch. |
| `brand` | Which logo to show: `مستر بخاري`, `نكهة الشواية` or `الحمراء البخاري` (English `mister-bukhari`, `nakhat-shawaya`, `al-hamra` also work). |
| `nameEn`, `nameAr` | Branch name. |
| `addressEn`, `addressAr` | Address. |
| `hoursEn`, `hoursAr` | Opening hours, free text. |
| `phone` | Phone number, shown as written. |
| `mapUrl` | Google Maps link for the Directions button. |

## socials.csv

| Column | Meaning |
|---|---|
| `platform` | One of `instagram`, `tiktok`, `snapchat`, `x`, `facebook`, `youtube`, `telegram`, `whatsapp`. Anything else gets a generic link icon. |
| `url` | Full link to the profile. |
| `label` | Name read out by screen readers. |

## site.csv

One setting per row.

| Key | Meaning |
|---|---|
| `whatsapp` | WhatsApp number with country code, digits only (e.g. `9665XXXXXXXX`). |
| `whatsappMessageEn`, `whatsappMessageAr` | Message pre-filled when a visitor opens the chat. |

## Photos

Put photos in `src/assets/photos/` (jpg, png, webp or avif). Until a photo exists the site shows a styled placeholder.

| Photo | File name |
|---|---|
| A dish | `src/assets/photos/menu/<id>.jpg`, e.g. `menu/main-1.jpg` |
| Hero (top of page) | `src/assets/photos/hero.jpg` |
| Story section | `src/assets/photos/story.jpg` |

## Wording

Headlines, the story text and button labels live in `src/lib/i18n.ts`.
