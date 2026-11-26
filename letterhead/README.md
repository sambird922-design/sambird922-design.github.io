# Letterhead website

A static site with five pages (Home, What we do, Approach, About, Contact) and a 404 page. No build step. Open `index.html` in a browser.

- `css/site.css`: all styles. Colours and fonts are set at the top and match the Letterhead brand kit.
- `js/site.js`: the mobile menu and the review request form.
- `assets/`: logo files, favicon and the link-preview image (`og.png`).
- `sitemap.xml`, `robots.txt`: for search engines. Both assume the address https://letterhead.co.nz.

## Hosting

The site is ready for Netlify: upload this folder as it is. The review request form is saved by Netlify Forms. On any other host the form opens the visitor's email app instead.

## Before it goes live

- Register letterhead.co.nz and set up `hello@letterhead.co.nz`, or change the address in the footer and contact page of each HTML file.
- The About page describes the founder's background. Check it reads the way you want.
