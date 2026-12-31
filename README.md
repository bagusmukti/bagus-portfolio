# Bagus Mukti Purnomo

Personal portfolio built with React, TypeScript and Vite. The pixel landscape in src/components/World.tsx is drawn on a canvas and follows the day/night switch. Fonts are bundled locally.

## Development

Run `npm ci` and `npm run dev`. Run `npm run lint` and `npm run build` before publishing. Vite writes the static site to `dist/`.

## Content

Edit `src/data.ts`.

- Each internship in `experience` has an organization, period and duration. About me uses `education`, `community` and `achievements`. Empty tabs appear in development only. Add a project contribution with a role and description to include it in Experience.
- Put the approved PDF in `public/` and set `resumeUrl` to its public path, such as `/resume.pdf`. Leave it empty to hide both CV links.
- Add projects with unique URL-safe IDs and screenshots imported from `src/assets/`. The home page shows up to three projects matching `featuredIds` in project list order.
- The full archive is at `#/work` and each project is at `#/work/<id>`. Hash links work on static hosts without redirect rules.
