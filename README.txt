JAX BEST HANDYMAN WEBSITE (build 2026-12-10)
=============================================
PAGES:  index.html (header, Services photo cards, Pricing menu), gallery.html, about.html,
        reviews.html, contact.html
FOLDERS: css/ (styles.css + extra.css), js/ (data.js + site.js), photos/ (26 job photos)

DEPLOY (GitHub Pages)
1. Create a new repository for Jax Best Handyman.
2. Upload the contents of this folder to the repository root (keep index.html at the root).
3. In repository Settings > Pages, publish from the main branch and root folder.
4. Test the GitHub Pages address before connecting jaxhandymanfl.com.

The future apps / behind-the-scenes page is intentionally kept out of this public website package.

CHANGE CONTACT INFO IN ONE PLACE
- Open js/data.js. The CONTACT block at the top controls every phone link, text link, email link,
  Facebook and Nextdoor link on every page (the page fills them in when it loads).
- The HTML files also hold the same values as a fallback for browsers without scripts. If you ever change the
  phone number or email, also search and replace it in the .html files.

ADD A PHOTO TO A SERVICE
- Put the .jpg in photos/ (about 1000 px tall, under 150 KB) and add ["photos/name.jpg","label"] to that
  service's photos list in js/data.js. Label can be empty. Do not use photos with faces or house numbers.

CHANGE A PRICE
- Prices live in js/data.js under PRICING. Edit the text, save, upload the file again.

LEFT OUT ON PURPOSE (ask C to add back)
- Electrical (minor): kept out because ads and posts exclude electrical. Decide if the website should show it.
- "500+ jobs", "5 stars on Angi", the two sample reviews (Marcus T., James K.) and the sample
  "Latoya R." job cards: none of these could be confirmed as real, so they were removed.
- The old stock photo in the hero. The hero now shows your own work.

STILL TO DO
- TV Mounting has no photo card yet (price row only). Add 2 or 3 finished-TV photos and it gets a card.
- A Jacksonville-specific project market average can replace the published Angi benchmark once verified local data is available.
- Publish through GitHub Pages and point jaxhandymanfl.com to the Pages address (never show the netlify.app address).
