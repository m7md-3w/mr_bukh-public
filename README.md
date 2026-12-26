**Live site: https://mr-bukh.vercel.app**

![Mister Bukhari home page](docs/screenshot.png)

# Mister Bukhari

One-page website for the restaurant: hero, menu preview, story, branch locations and footer.
Arabic (default, right-to-left) and English, light and dark mode. Built with Vue 3, Vite and Tailwind CSS 4.

```bash
npm install
npm run dev      # local preview with live reload
npm run build    # production build in dist/
```

## Updating content

No code needed for day-to-day changes:

- **Menu, branches, social links, WhatsApp number**: edit the CSV files in [data/](data/). Column guide in [data/README.md](data/README.md).
- **Photos**: drop files into `src/assets/photos/` using the names in [data/README.md](data/README.md).
- **Headlines and story text**: [src/lib/i18n.ts](src/lib/i18n.ts).

A link can force a language: add `?lang=en` or `?lang=ar` to the address.

## Where things are

| Path | What |
|---|---|
| `src/components/` | One file per page section |
| `src/lib/data.ts` | Reads the CSV files and photos |
| `src/lib/prefs.ts` | Language and theme switching |
| `src/index.css` | Colours, fonts and shared styles |
| `design-system/mister-bukhari/` | Design rules (`MASTER.md`, overridden by `pages/landing.md`) |
