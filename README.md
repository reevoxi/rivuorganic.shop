# Rivu Organic

Premium organic grocery & natural products landing page — built with React 19, Vite, Tailwind CSS v4, and Framer Motion.

Live domain: [rivuorganic.shop](https://rivuorganic.shop)

## Tech Stack

- **React 19** + **Vite** — fast dev server and optimized production builds
- **Tailwind CSS v4** — utility-first styling via `@tailwindcss/vite`
- **Framer Motion** — scroll and hover animations
- **Lucide React** — icon set
- Frontend only — no backend, no database, no authentication

## Getting Started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

### Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/       Page sections (Navbar, Hero, Products, Footer, etc.)
  data/             Site content (categories, products, testimonials, FAQ, stats)
  App.jsx           Assembles all sections
  main.jsx          React entry point
  index.css         Tailwind import + theme tokens (colors, fonts, animations)
public/
  favicon.svg
```

## Sections

Navbar · Hero · Featured Categories · Why Choose Us · About · Featured Products · Testimonials · Organic Process Timeline · Stats · FAQ · CTA · Footer

## Deployment (Netlify)

This project includes a `netlify.toml` with the build command and SPA redirect already configured:

- Build command: `npm run build`
- Publish directory: `dist`

To deploy: push this repo to GitHub/GitLab/Bitbucket and connect it in Netlify, or run `netlify deploy` from the Netlify CLI. No environment variables are required.

## Content Notes

- Product and category images are placeholders from Unsplash.
- Product prices and "Add to Cart" are UI-only — there is no backend or checkout logic.
