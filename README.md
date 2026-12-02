# Anmol Gangawat – Portfolio

A personal portfolio website built with React, TypeScript and Vite. It shows my services, experience, skills and recent projects, and has a contact section with a WhatsApp button.

## Features

- Animated network background in the hero section
- Sections: About, Services, Experiences, Skills, Projects, Contact
- Technology icons from `react-icons`
- Project carousel with Prev and Next buttons
- "Let's Talk" button opens WhatsApp
- Each project links to its live website or app page
- Responsive design for desktop and mobile

## Tech Stack

- React 18
- TypeScript
- Vite
- react-icons
- Plain CSS

## Getting Started

Install the packages:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
portfolio-react/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx                      # App entry point
    ├── App.tsx                       # All page sections
    ├── data.ts                       # Content: services, experience, skills, projects
    ├── icons.ts                      # Technology icon mapping
    ├── index.css                     # All styling
    └── components/
        └── NetworkBackground.tsx     # Animated hero background
```

## How to Edit the Content

- **Text and projects:** edit the arrays in `src/data.ts` (`SV`, `EX`, `SK`, `PJ`).
- **Project links:** change the last item of each project in `PJ`.
- **Contact details:** edit `CONTACTS` and `HERO_LINKS` in `src/App.tsx`.
- **WhatsApp number:** edit the `wa.me` link on the "Let's Talk" button in `src/App.tsx`.
- **Colors and spacing:** edit the variables at the top of `src/index.css`.
- **Technology icons:** add or change entries in `src/icons.ts`.

## Deployment

The easiest way is to deploy on Vercel or Netlify:

1. Push the project to GitHub.
2. Import the repository on Vercel or Netlify.
3. Use the build command `npm run build` and the output folder `dist`.

## Contact

- GitHub: https://github.com/Anmol-Gangawat
- LinkedIn: https://www.linkedin.com/in/anmol-gangawat
- Email: anmolgangawat28@gmail.com
- Phone: +91 9773527542
