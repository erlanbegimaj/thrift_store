# Re-loved — Thrift Store

A multi-page responsive website for a second-hand clothing store in Almaty.

## Student information

- **Full name:** Begimai Yerlan
- **Student ID:** `080418654025`
- **Group:** Not specified in the project files
- **Niche:** `niche-8` — Thrift Store
- **Project title:** Re-loved

## Seed / theme colors

The project identity uses the following colors, defined as CSS variables in
`styles.css` and `style.css`:

- **Hue / primary color:** `#202D59` (approximately 226 degrees)
- **Accent:** `#A855E8` (approximately 274 degrees)
- **Text:** `#202D59`
- **Background:** `#FFFFFF`

The primary and accent variables are used for headings, navigation, buttons,
links, category cards, footers and page accents.

## Pages

- `index.html` — home page with store introduction, categories and contact
  form
- `shop.html` — product catalogue with category filters, search and sorting
- `about.html` — additional store information
- `faq.html` — frequently asked questions

Every page includes shared navigation and the required footer watermark:

```text
CSE6624 | BEGIMAI_YERLAN | 080418654025 | 8
```

## Features

- Semantic HTML structure with `<header>`, `<nav>`, `<main>`, `<section>`,
  `<article>` and `<footer>`
- Responsive layout for mobile and desktop using Bootstrap 5, CSS Flexbox and
  CSS Grid
- Shared navigation and active-page states
- Product search, category filtering and price/name sorting
- Saved-items feature stored in `localStorage`
- Product details modal
- Category cards generated from `js/data.js`
- FAQ accordion
- Contact form with associated labels, required fields, custom validation
  messages and a success state
- Keyboard focus styling and Bootstrap validation feedback
- Useful image alternative text and `lang="en"` on HTML pages

## JavaScript

The JavaScript is in `js/script.js`; product data and categories are in
`js/data.js`.

The main interactions are:

1. Filtering and sorting products by category, search text and saved status.
2. Opening product details and saving or removing favorites with
   `localStorage`.
3. Resetting filters and showing an empty-results state.
4. Validating the contact form in the browser and displaying a success
   message.

## How to open the site

### With VS Code Live Server

1. Open this repository in VS Code.
2. Install the **Live Server** extension if it is not already available.
3. Open `index.html`.
4. Use **Open with Live Server**.

### With any static server

Because the project is made with HTML, CSS and JavaScript, it can be served
from the repository root. For example:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/` in a browser.

All links and assets use relative paths, so the site can also be opened from
the repository folder or an extracted ZIP.

## Project structure

```text
.
├── index.html
├── shop.html
├── about.html
├── faq.html
├── style.css
├── styles.css
├── js/
│   ├── data.js
│   └── script.js
└── screenshots/
```

## Screenshots

Screenshots for the pre-defense checklist should be placed in the
[`screenshots/`](screenshots/) folder:

- VS Code project view
- Mobile layout
- JavaScript shop/filter feature
- Form validation and success state

No screenshot files are currently present in the repository.

## AI tools

GitHub Copilot was used to prepare this README and review the existing project
files. The student is responsible for understanding and being able to explain
every file, feature and JavaScript function during the defense.

## Technology stack

- HTML5
- CSS3
- Bootstrap 5
- Vanilla JavaScript
- Browser `localStorage`

No React, Vue, Angular, Node.js, databases or site-builder stack is used.
