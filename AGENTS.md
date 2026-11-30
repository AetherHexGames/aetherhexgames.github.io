# AGENTS.md

## Project Overview
This repository contains the official website for our game studio. The site serves as our digital storefront, showcasing our game portfolio, studio history, and community updates. 

## ⚠️ STRICT TECHNOLOGY CONSTRAINTS
You must adhere strictly to the following technology rules. **Do not suggest, install, or use any external dependencies, libraries, or frameworks.**

- **HTML:** Native HTML5 only.
- **CSS:** Native CSS3 only. No preprocessors (Sass, Less) and no frameworks (Tailwind, Bootstrap, Bulma).
- **JavaScript:** Vanilla JavaScript (ES6+) only. No libraries (jQuery, React, Vue, GSAP, etc.).
- **Build Tools:** None. No npm, yarn, webpack, vite, or babel. The code must run directly in the browser as plain text files.

## Directory Structure
The project uses a simple, flat directory structure without complex build pipelines.

- `build/`(Codebase)
- `index.html`, `games.html`, `about.html`, etc. (Root level HTML files)
- `css/` (Native stylesheets)
- `js/` (Vanilla JavaScript files)
- `assets/` (All graphic and media assets)

### The `assets/` Directory
All graphic assets are stored inside the `assets/` directory. You must reference these using relative paths. The directory is strictly organized as follows:

- `assets/` - Studio logos, favicons, and brand marks.
- `assets/[GAME]` - Feature graphics, promotional banners and logos of the game.
- `assets/[GAME]/screenshots/` - In-game screenshots and gameplay imagery.

*Example usage:* `<img src="assets/DuckyClicker/screenshots/game1_level1.jpg" alt="Game 1 Level 1 Screenshot">`

## Coding Standards

### HTML
- Use semantic HTML5 tags (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- Ensure all images have descriptive `alt` attributes.
- Maintain proper heading hierarchy for accessibility.

### CSS
- Use modern native CSS features (Flexbox, Grid, CSS Variables).
- Follow a consistent naming convention (like BEM) to avoid specificity issues.
- Ensure responsive design using native media queries (`@media`).
- Use CSS variables (`:root`) for global colors, typography, and spacing to maintain the studio's brand identity.

### JavaScript
- Use modern Vanilla JS (ES6+ modules, `const`/`let`, arrow functions, async/await).
- Use native DOM manipulation (`document.querySelector`, `createElement`, `addEventListener`).
- Use the native `fetch` API for any data loading.
- Implement native CSS animations and transitions for UI interactions instead of JS animation libraries.
- Ensure scripts are deferred or placed at the end of the `<body>` to prevent render blocking.

## Agent Instructions
- When generating code, always provide the complete file content. Do not use placeholders like `<!-- rest of the code -->`.
- If a requested feature typically requires a library (e.g., a complex image carousel or parallax effect), implement it using native CSS and Vanilla JS. Do not add external dependencies.
- Always verify that file paths for images correctly point to the appropriate subdirectories inside `assets/`.
- Keep performance in mind: minimize DOM reflows, use efficient event delegation, and ensure images are properly sized and formatted.
