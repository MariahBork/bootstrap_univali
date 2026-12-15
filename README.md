# Meteora E-commerce Page

A responsive e-commerce landing page built with **Bootstrap 5**, reproducing the Meteora
store layout. The exercise was component-based structure: instead of one long HTML file,
each section is its own fragment loaded at runtime.

## The page

- **Navbar** with search and category links
- **Carousel** with promotional banners
- **Category mini cards** — "browse by category"
- **Product big cards** — the featured products grid

## Component loading

Each section lives in its own file and is injected into the page with `fetch`:

```javascript
fetch('navbar.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('navbar-mainpage').innerHTML = data;
  });
```

The HTML defines empty containers (`#navbar-mainpage`, `#carousel-mainpage`,
`#minicards-mainpage`, `#bigcards-mainpage`) and the script fills them.

**Why it broke at first:** the paths were written as `fetch('../navbar.html')`, as if the
page were inside a subfolder. Since all files sit together at the root, the fetch returned
404 and none of the components appeared — the page opened with a blank header and no
products. The paths are now relative to the file's actual location.

## Responsive behaviour

The layout uses the Bootstrap grid and breakpoints throughout, so cards reflow from
several per row on desktop to one per row on mobile without any custom media queries.

## How to view

Opening `index.html` directly will not work: `fetch` on `file://` is blocked by the
browser's security policy. Serve the folder:

```bash
git clone https://github.com/MariahBork/bootstrap_univali.git
cd bootstrap_univali
python3 -m http.server 8000
```

Then open `http://localhost:8000/index.html`.

## Structure

```
bootstrap_univali/
├── index.html        page shell with empty containers
├── navbar.html       navigation
├── carousel.html     banner carousel
├── minicard.html     category cards
├── bigcard.html      product cards
└── loadings.js       fetches and injects the fragments
```

## What I would do differently

- **Bundle the components.** Four `fetch` requests on load means four round trips before
  the page is complete, plus a flash of empty space. Server-side includes or a static
  site generator would send the assembled page in one request.
- **Handle fetch failure.** If a fragment fails to load, the container simply stays
  empty with no message.
- **Move the product data to JSON** and render the cards from it, instead of repeating
  the card markup inside `bigcard.html`.

---

**Author:** Mariah Bork · Computer Science, Univali
