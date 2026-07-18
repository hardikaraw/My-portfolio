# Hardik Araw — Developer Portfolio

A premium, dark, futuristic developer portfolio built with **plain HTML, CSS and JavaScript** —
no frameworks, no build step. Designed to feel like an Apple / Linear / Vercel product page.

Live sections: Hero (with typing animation), About, Skills, Projects (with filtering), Achievements
timeline, Education, Contact form, and a glass-morphism UI throughout with animated gradient blobs,
a canvas particle field, a custom cursor, scroll-reveal animations and a professional loading screen.

---

## 📁 Folder structure

```
portfolio/
├── index.html              # All markup / sections
├── css/
│   └── style.css           # All styles (tokens, layout, animation, responsive)
├── js/
│   └── script.js           # All interactivity (vanilla JS, no dependencies)
├── assets/
│   ├── macbook.svg              # Hero illustration (code editor + laptop)
│   ├── Hardik_Araw_Resume.pdf   # Placeholder resume — replace with your real PDF
│   └── projects/
│       ├── chatbot.svg          # Java AI Chatbot mockup
│       ├── hotel.svg            # Hotel Reservation System mockup
│       └── grades.svg           # Student Grade Tracker mockup
└── README.md
```

No external icon libraries or JS frameworks are used — every icon is inline SVG, and every
illustration is a hand-built SVG placeholder (gradients + code motifs), so the site loads instantly
and works completely offline once downloaded. The only external requests are two Google Fonts
(Space Grotesk, Inter, JetBrains Mono) — optional, and the page will fall back to system fonts if
they're blocked.

---

## ✏️ How to personalize

### 1. Replace your resume
Drop your real resume PDF into `assets/` and make sure the filename matches the link in
`index.html`:
```html
<a href="assets/Hardik_Araw_Resume.pdf" class="btn btn-secondary" download>
```

### 2. Update a project card
Every project lives in its own clearly marked block inside `index.html`, wrapped like this:
```html
<!-- ================= PROJECT CARD 1 — EDIT ONLY THIS BLOCK TO UPDATE ================= -->
<article class="project-card glass-card" ... data-category="java ai">
  ...
</article>
<!-- ================= END PROJECT CARD 1 ================= -->
```
To update a project, only touch the content **inside** its block:
- Swap `assets/projects/chatbot.svg` for a real screenshot (any image works — `.png`, `.jpg`, `.webp`).
- Edit the title, description, tech-stack tags, and the GitHub / Live Demo links.
- Update `data-category` (space-separated: `java`, `ai`, `data`) so the filter buttons keep working.

To add a **new** project, copy an entire `<article class="project-card">...</article>` block and
paste it inside `<div class="projects-grid">`.

### 3. Update text content
Your name, subtitle, About Me copy, skills, achievements, education and contact details are all
plain text/markup in `index.html` — search for the section by its `<!-- ============ SECTION ============ -->`
comment and edit directly.

### 4. Contact form (already connected)
The form now submits to Formspree (`https://formspree.io/f/xdaqgzbj`) using `fetch`, so submissions
send real email without ever leaving or reloading the page. If you ever need to point it at a
different Formspree form, update **both**:
- the `action="..."` attribute on the `<form id="contactForm">` in `index.html`
- nothing else — `js/script.js` reads `contactForm.action` automatically

### 5. Colors & theme
All colors, fonts, spacing and radii are defined once as CSS variables at the top of
`css/style.css` under `:root`. Change a value there and it updates everywhere.

---

## 🚀 Deploy to GitHub Pages

1. **Create a repository** on GitHub (e.g. `hardik-portfolio`), or use your existing
   `<your-username>.github.io` repository for a root-level personal site.

2. **Push this project** to the repository:
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial commit: portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to your repository on GitHub → **Settings** → **Pages** (left sidebar).
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Set **Branch** to `main` and folder to `/ (root)`, then click **Save**.

4. **Wait ~1 minute**, then visit:
   - `https://<your-username>.github.io/<your-repo>/` — if you used a regular repo name, or
   - `https://<your-username>.github.io/` — if your repo is named `<your-username>.github.io`.

5. **Custom domain (optional)**: add a `CNAME` file at the project root containing your domain
   (e.g. `hardikaraw.dev`), then point your domain's DNS to GitHub Pages per
   [GitHub's custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

No build tools, no `npm install`, no config — it's static HTML/CSS/JS, so GitHub Pages serves it as-is.

---

## ♿ Accessibility & performance notes

- Semantic HTML5 landmarks (`header`, `main`, `section`, `footer`), skip-to-content link, visible
  focus states, `aria-live` status on the contact form, and `alt` text on every image.
- Respects `prefers-reduced-motion`: animations are disabled for users who request reduced motion.
- Custom cursor and cursor-based effects are automatically disabled on touch devices.
- All illustrations are lightweight inline SVG — no large image downloads, no layout shift.
- Canvas particle count scales with viewport size to stay smooth on smaller devices.

---

Designed & developed by **Hardik Araw**.
## About This Project

This portfolio website was created with the help of AI tools for design ideas, guidance, and code improvement. I customized, implemented, and finalized the project myself.
