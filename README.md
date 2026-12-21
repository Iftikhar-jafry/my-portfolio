# Iftikhar Jafry — AI Engineer Portfolio

A responsive personal portfolio built with **HTML, CSS and vanilla JavaScript**, hosted with GitHub Pages.

## Portfolio

- **Live website:** https://iftikhar-jafry.github.io/my-portfolio/
- **GitHub:** https://github.com/Iftikhar-jafry
- **LinkedIn:** https://www.linkedin.com/in/iftikhar-jafry/

## Design and features

- Dark-first visual design with an optional light theme.
- Responsive navigation for desktop and mobile.
- Animated hero keywords and scroll progress indicator.
- Scroll-triggered section reveals.
- Data-driven project cards with category filters.
- Reduced-motion support and semantic page structure.
- Résumé link and professional contact links.

## Technology

- HTML5
- CSS3 (custom properties, Grid, Flexbox and responsive media queries)
- Vanilla JavaScript (ES modules, Intersection Observer and localStorage)
- Font Awesome icons and Google Fonts

## Project structure

```text
my-portfolio/
├── Asset/                    # Project screenshots and demo videos
├── CSS Files/
│   └── portfolio.css         # Main design system and responsive styles
├── JS-Files/
│   ├── Data.js               # Portfolio project data
│   ├── TagCreation.js        # Dynamic project cards and filters
│   ├── portfolio.js          # Navigation, reveal and scroll interactions
│   └── theme-toggle.js       # Persistent dark/light theme
├── favicon/
├── Iftikhar_Hussain.pdf      # Résumé
└── index.html
```

## Run locally

Because the project uses JavaScript modules, run it through a local web server rather than opening `index.html` directly.

For example, with Python:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Updating projects

Edit the project list in `JS-Files/Data.js`. Add a matching entry in the `projectDetails` object in `JS-Files/TagCreation.js` to define its category, icon and summary. Use the categories `ai`, `data` or `software`.

## Deployment

The redesign is being developed on the `redesign/ai-engineer-portfolio` branch. The existing default branch remains the live version until the redesign has been reviewed and merged.

---

Built by **Iftikhar Jafry**.
