# Zentrova Digital – Interactive Business Website

**Devixo Solutions – Web Development Internship Program**
**Task 02: Interactive Business Website**

## Project Description

A fully responsive, multi-page business website for **Zentrova Digital**, a creative digital agency in Karachi
(a fictional business made for this task). It is built with **HTML5, CSS3 and vanilla JavaScript** only.
No frameworks, libraries, templates or jQuery are used. The site has five pages, one consistent coral, navy and
amber colour scheme, a dark mode, and **16 interactive JavaScript features**.

## Technologies Used

- **HTML5** – semantic pages (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`) and ARIA attributes
- **CSS3** – custom properties (light and dark themes), Flexbox, CSS Grid, media queries, transitions and keyframe animations
- **JavaScript (ES6+, vanilla)** – DOM events, `IntersectionObserver`, `localStorage`, `requestAnimationFrame`, `Intl` time zones
- **Google Fonts** – Sora for headings and Inter for body text

## Pages

| Page | File | What it contains |
|---|---|---|
| Home | `index.html` | Hero with typing animation, client strip, services preview, animated counters, project image slider, 4-step process, testimonial slider, call-to-action |
| About | `about.html` | Company story, animated skill bars, mission / vision / values, timeline 2019–2026, team cards |
| Services | `services.html` | Six service cards, pricing plans with a monthly / yearly toggle, FAQ accordion |
| Portfolio | `portfolio.html` | Nine projects with category filters, lightbox preview and counters |
| Contact | `contact.html` | Contact details, office hours with live "open now" status, validated contact form, illustrated map |

## JavaScript Features (16)

The task asks for at least 6. All of them are in `js/main.js`.

| # | Feature | Where | How it works |
|---|---|---|---|
| 1 | **Dark / light mode** | All pages | Toggle button switches `data-theme` on `<html>`; the choice is saved in `localStorage` and the system setting is used on the first visit |
| 2 | **Responsive navigation menu** | All pages | Hamburger button opens the menu on tablet and mobile; closes on link click, outside click, `Esc` or resize; marks the current page |
| 3 | **Sticky header + scroll progress bar** | All pages | Header gets a blurred background after scrolling; a thin bar at the top shows how far you have read |
| 4 | **Typing animation** | Home | Hero text types and deletes "beautiful websites", "smart mobile apps", "bold branding", "AI video ads" |
| 5 | **Animated counters** | Home, About, Portfolio | Numbers count up from 0 when they scroll into view (`IntersectionObserver` + `requestAnimationFrame`) |
| 6 | **Image slider + testimonial slider** | Home | Autoplay, previous / next arrows, dots, slide counter, keyboard arrows, touch swipe, pause on hover |
| 7 | **FAQ accordion** | Services | Opens one answer at a time with a smooth height animation and `aria-expanded` |
| 8 | **Contact form validation** | Contact | Live checks for name, email, phone, service, message length and consent; error messages, character counter, loading state and success message |
| 9 | **Scroll-to-top button** | All pages | Appears after 400px of scrolling, with a ring that fills as you scroll; smooth scroll back to the top |
| 10 | **Portfolio filter** | Portfolio | Filters projects by Web Design, App Design, Branding and AI Video, with counts on each button |
| 11 | **Lightbox** | Portfolio | Click a project to see it large; next / previous buttons, arrow keys and `Esc` to close |
| 12 | **Pricing toggle** | Services | Switches all plan prices between monthly and yearly (20% off) |
| 13 | **Scroll reveal animations** | All pages | Sections fade and slide in as they appear on screen |
| 14 | **Animated skill bars** | About | Bars fill to their percentage when visible |
| 15 | **Newsletter validation** | Footer, all pages | Checks the email and shows a success or error message |
| 16 | **Live office status + auto year** | Contact, footer | Shows "Open now" or "Closed now" from the current time in Karachi; the footer year updates itself |

Accessibility is built in: a skip link, labels on every form field, `aria-*` states on the menu, slider, accordion and
lightbox, visible focus outlines, keyboard support, and a `prefers-reduced-motion` setting that turns animations off.

## Design

- **Colours:** coral `#FF5A36` (primary), navy `#14213D`, amber `#FCA311` (accent) on a warm off-white `#FAF8F5`.
  The dark theme uses deep navy surfaces. Every colour is a CSS variable in `:root`, so both themes stay consistent.
- **Typography:** Sora for headings, Inter for text.
- **Responsive:** breakpoints at 992px (tablet: hamburger menu, two-column grids) and 640px (mobile: one column).
  Grid tracks use `minmax(0, 1fr)` so nothing can push the page wider than the screen.
- **Images:** all project images and illustrations were generated for this project, so there are no copyright issues.

## Project Structure

```
devixo-week2-business-website/
├── index.html              # Home
├── about.html              # About
├── services.html           # Services, pricing, FAQ
├── portfolio.html          # Portfolio with filter and lightbox
├── contact.html            # Contact form and details
├── css/
│   └── style.css           # All styles, light and dark themes
├── js/
│   └── main.js             # All 16 JavaScript features
├── images/
│   ├── favicon.svg
│   ├── about-studio.jpg
│   └── portfolio-1.jpg … portfolio-9.jpg
├── screenshots/
│   ├── desktop/            # Desktop pages (1440px)
│   ├── tablet/             # Tablet view (820px)
│   ├── mobile/             # Mobile pages (390px)
│   ├── features/           # One screenshot per JavaScript feature
│   └── code/               # Code screenshots used in the report
├── report/
│   └── 2024F-BCS-126_Tamseel Akhtar_Web Task 2.pdf
└── README.md
```

## Screenshots

### Desktop
![Home page, desktop](screenshots/desktop/desktop-home.png)

### Mobile
![Home page, mobile](screenshots/mobile/mobile-home.png) ![Mobile menu open](screenshots/features/feature-02-mobile-menu.png)

### Dark mode
![Dark mode](screenshots/features/feature-01-dark-mode.png)

| Page | Desktop | Mobile |
|---|---|---|
| Home | [view](screenshots/desktop/desktop-home-full.png) | [view](screenshots/mobile/mobile-home-full.png) |
| About | [view](screenshots/desktop/desktop-about-full.png) | [view](screenshots/mobile/mobile-about-full.png) |
| Services | [view](screenshots/desktop/desktop-services-full.png) | [view](screenshots/mobile/mobile-services-full.png) |
| Portfolio | [view](screenshots/desktop/desktop-portfolio-full.png) | [view](screenshots/mobile/mobile-portfolio-full.png) |
| Contact | [view](screenshots/desktop/desktop-contact-full.png) | [view](screenshots/mobile/mobile-contact-full.png) |

Feature screenshots are in [`screenshots/features`](screenshots/features).

## How to Run the Website

1. Download or clone this repository:
   ```bash
   git clone https://github.com/tamseelsyed5-prog/devixo-week2-business-website.git
   ```
2. Open the `devixo-week2-business-website` folder.
3. Double-click `index.html` to open it in any modern browser (Chrome, Edge, Firefox).
4. Optional: in VS Code, right-click `index.html` and choose **Open with Live Server**.

No installation or build step is needed. All paths are relative, so the site also works on GitHub Pages.

## Deployment (Bonus)

The site is ready for **GitHub Pages**: Repository **Settings → Pages → Deploy from a branch → `main` / root → Save**.
Live link after deployment: https://tamseelsyed5-prog.github.io/devixo-week2-business-website/

## GitHub Repository

**Link:** https://github.com/tamseelsyed5-prog/devixo-week2-business-website

## Author

**Syed Tamseel Akhtar**
BCS Student, Sir Syed University of Engineering and Technology (SSUET), Karachi
Web Development Intern, Devixo Solutions

- Email: tamseelsyed5@gmail.com
- LinkedIn: https://www.linkedin.com/in/tamseel-syed-84610a246
- Behance: https://www.behance.net/tamseelsyed

© 2026 Syed Tamseel Akhtar. Zentrova Digital is a fictional business created for this internship task.
