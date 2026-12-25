# Softzivo Portfolio Lite for Vue

A portfolio for developers, built with Vue 3.5, Vite 8 and Tailwind CSS 4. One line runs from the harbour at the top down through your work, your jobs and your posts to your email address.

**[Live demo](https://demo.softzivo.com/portfolio-lite-vue/)** · [Product page](https://softzivo.com/products/portfolio-lite-vue)

[![The top of the home page, with a ferry in a harbour](.github/screenshot.png)](https://demo.softzivo.com/portfolio-lite-vue/)

| Page | What it shows |
| --- | --- |
| `/` | Illustrated opening, three projects, about, experience, services, latest posts, contact |
| `/work/` | Every project, with a filter by tool |
| `/work/<name>/` | The story of one project |
| `/writing/` | All posts |
| `/writing/<name>/` | One post, written in Markdown |
| `/cv/` | A CV made from the same content, ready to print or save as PDF |

- Text in one file, posts as Markdown files
- Light and dark, following the device until the visitor chooses
- RSS feed, sitemap and link previews
- Builds to plain files, so any web host can serve it
- No tracking and no UI library

## Run it

You need Node.js 22.18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Make it yours

1. Open `src/content.ts` and replace the name, the texts, the email, the jobs, the services and the projects. The person and everything in it are made up. Projects with `featured: true` are on the home page.
2. Put your project pictures in `public/work`, 1200 by 750 pixels. PNG, JPG, WebP and SVG all work.
3. Write posts in `src/posts`. Each file starts with a title, a date and a summary. The file name becomes the address.
4. Set `url` in `src/content.ts` to your own address. The sitemap, the feed and link previews use it.
5. Replace `public/icon.svg`, the small picture in the browser tab, and `public/opengraph-image.png`, the picture shown when someone shares your link.

The harbour is drawn in `src/components/Harbour.vue`. Change the colors and shapes there, or put your own picture in its place. All other colors are in `src/assets/main.css`.

To leave out a section, delete its `<Section>` in `src/pages/HomePage.vue` and its link in `src/components/Header.vue`.

## Put it online

```bash
npm run build
```

Every page is written as a finished file, so search engines and link previews see the full text. Upload the `dist` folder to your host. The site expects to be at the root of a domain. To use a folder, such as `example.com/portfolio`, you would have to change the addresses that start with `/`.

## Other versions

The same design is available for [Next.js](https://github.com/softzivo/softzivo-portfolio-lite), [Angular](https://github.com/softzivo/softzivo-portfolio-lite-angular) and [Bootstrap](https://github.com/softzivo/softzivo-portfolio-lite-bootstrap).

## License

MIT, see `LICENSE`. From npm: the Familjen Grotesk font (SIL Open Font License), Lucide icons (ISC) and marked (MIT).

Made by [Softzivo](https://softzivo.com).
