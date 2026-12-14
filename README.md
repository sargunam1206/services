# Mabrey General Maintenance website

React + Vite + Tailwind CSS. Static site, no server needed.

## Run it

    npm install
    npm run dev       # preview while editing
    npm run build     # final files are created in dist/

Upload the contents of `dist/` to Cloudflare Pages, Netlify or your hosting.

## Change content

- Company details, services, areas, FAQs, reviews: `src/content.js`
- Headlines and About text: `src/pages/`
- Colours: top of `src/index.css`
- Logo: `public/logo.png`
- Gallery photos: put files in `public/img/`, then list them under `gallery` in `src/content.js`

## Before going live

- [ ] Confirm the services match the company trade licence
- [ ] Confirm working hours and areas served
- [ ] Confirm the About text and the "quotation before work" promise
- [ ] Add a Web3Forms key in `src/content.js` (`WEB3FORMS_KEY`)
- [ ] Add real photos
- [ ] Add your social media addresses (`social` in `src/content.js`) and delete the unused ones
