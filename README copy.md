# Portfolio Website

A minimalist portfolio website built with Astro and Tailwind CSS.

## 🚀 Project Structure

```
/
├── public/
│   ├── images/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CodeBlock.astro
│   │   └── ProjectCard.astro
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       ├── projects/
│       │   ├── [slug].astro
│       │   └── index.astro
│       ├── about.astro
│       ├── contact.astro
│       ├── index.astro
│       └── resume.astro
└── package.json
```

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build the production site to `./dist/`           |
| `npm run preview`         | Preview the build locally, before deploying      |

## 👀 Content

- **Home**: Introduction, featured project, and call-to-action sections
- **Projects**: Grid layout of projects with detail pages for each
- **Resume**: Professional experience, education, skills, and certifications
- **About**: Personal background and approach to projects
- **Contact**: Contact information and social media links

## 🎨 Design

The design follows a minimalist aesthetic inspired by Palantir's design language, focusing on:
- Clean typography using Inter font
- Ample white space
- Muted color palette (primarily black, white, and grays)
- Responsive layout for all devices

## 📝 Notes

Before deploying to production:
1. Replace placeholder images in `/public/images/`
2. Update personal information throughout the site
3. Add a real PDF resume for the download link