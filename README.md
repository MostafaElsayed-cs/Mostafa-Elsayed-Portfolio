# Mostafa Sliem — Machine Learning & AI Engineer Portfolio (`</MS>`)

A modern, responsive, bilingual (English / Arabic with full RTL/LTR support) portfolio website built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)** — with zero frameworks or CSS libraries.

## Features

- **Dark & Light Themes**: Defaults to Dark Mode (`#000000` background, `#1D546D` primary, `#EAECF0` text) and supports Light Mode (`#0066CC`, `#0099FF`, `#605EA1`), persisted in `localStorage`.
- **Interactive Particles Background**: Canvas-based floating particle network with mouse interaction on desktop, responsive density on mobile, and automatic pause/static rendering for `prefers-reduced-motion`.
- **Introduction & Loader**: `</MS>` typing reveal with progress animation and smooth Hero entrance.
- **Complete Bilingual Support (EN / AR)**: Full content translation, `dir="rtl"` / `dir="ltr"` switching, Arabic typography (`Cairo` / `Tajawal`), and `localStorage` persistence.
- **Sticky Navigation**: Active section scroll-spy, animated desktop sliding indicator, mobile hamburger drawer, language switcher, theme toggle, and Download CV button.
- **Authentic Content & Editable Placeholders**: No fabricated metrics, jobs, reviews, or CV files — all missing details use clear editable placeholders.
- **Accessible & Performant**: Semantic HTML5, keyboard navigation, skip link, lazy-loaded project media, and graceful fallback handling.

## Project Structure

```text
Mostafa-Elsayed-Portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── icons/
    │   └── favicon.svg
    ├── images/
    │   ├── profile-placeholder.svg
    │   ├── project-food-waste.svg
    │   └── project-future.svg
    └── documents/
        └── README.txt          # Place Mostafa_Sliem_CV.pdf here
```

## How to Run Locally

Because the Download CV check uses `fetch` (`HEAD`), serving via a local HTTP server is recommended:

```bash
# Python 3
python -m http.server 8000

# or Node.js
npx serve .
```

Then open `http://localhost:8000` in your browser. (Opening `index.html` directly also works cleanly.)

## How to Customize

1. **Profile Photo**: Replace `assets/images/profile-placeholder.svg` or update the `src` of `.portrait-img` in `index.html` to point to `assets/images/profile.jpg`.
2. **CV PDF**: Add your real CV file as `assets/documents/Mostafa_Sliem_CV.pdf`. The Download CV button will automatically download it.
3. **About & Education Placeholders**: Edit the placeholder fields in `index.html` and their translations in `TRANSLATIONS` inside `script.js`.
4. **Skills**: Edit `SKILLS_DATA` in `script.js`. Unverified frameworks/tools (`PyTorch`, `TensorFlow`, `Flask`, `FastAPI`, `REST APIs`, `Docker`) have `verified: false` by default — switch to `true` once verified.
5. **Projects**: Edit `PROJECTS_DATA` in `script.js` to add Project 01's `modelName`, `metrics`, `githubUrl`, `demoUrl`, or populate Projects 02–04.
6. **Testimonials**: Add verified entries to `TESTIMONIALS_DATA` in `script.js`. When empty, the Testimonials section and its navbar link remain gracefully hidden.
7. **Contact Form Backend**: Set `PORTFOLIO_CONFIG.contactEndpoint` in `script.js` (e.g., a Formspree or backend endpoint). Until configured, the form validates inputs and provides direct Email (`mailto:`) and WhatsApp delivery buttons.
