<div align="center">

# 📊 Catalyst Analytics

**A data and AI solutions company website with service, portfolio, team, and contact pages.**

[Українська версія](README.uk.md) · [GitHub repository](https://github.com/RVasyliuk-2003/Catalyst-Analytics)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![SCSS Modules](https://img.shields.io/badge/Styles-SCSS%20Modules-CD6799?logo=sass&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployment-Vercel-000000?logo=vercel&logoColor=white)

</div>

---

## ✨ Features

**Company website**

- Landing page with a hero section, partner carousel, and company highlights
- Dedicated Services, About Us, Portfolio, Career, and Contact pages
- Responsive layouts for desktop, tablet, and mobile screens
- Shared header navigation and footer with contact and social links

**Portfolio and careers**

- Case studies with keyword search, category filtering, and sorting
- Case study detail pages selected by ID, with project overview, architecture, metrics, technology stack, deliverables, gallery, and testimonial
- Career positions with filtering and individual job detail pages
- Service and industry cards link to portfolio results using URL query parameters

**Navigation**

- React Router routes for the main site pages and detail pages
- New route navigation starts at the top of the page
- Portfolio filters can be opened from a URL, for example `/portfolio?category=Machine%20Learning`

---

## 🧱 Tech stack

| Area | Tools |
| --- | --- |
| Frontend | React 19, TypeScript |
| Build tool | Vite 8 |
| Routing | React Router 7 |
| Styling | SCSS Modules, global CSS |
| UI components | Swiper, `react-international-phone` |
| Deployment | Vercel |

---

## 🏗️ Architecture highlights

- `src/main.tsx` mounts the app and provides `BrowserRouter`.
- `src/App.tsx` composes the shared header, routed content, and footer. Its `ScrollToTop` component resets scroll position when the route changes.
- `src/components/MainPage/Main.tsx` defines the application routes.
- Each page and component keeps its styles in a nearby SCSS module.
- Content for services, industries, case studies, and jobs is stored in TypeScript data files and rendered by corresponding components.
- The Portfolio page reads `category` and `search` query parameters to initialize the Case Studies filters.
- `vercel.json` runs `npm run build`, serves the `dist` directory, and rewrites requests to `index.html` for client-side routes.

---

## 🚀 Getting started

**Requirements:** Node.js and npm.

```bash
git clone https://github.com/RVasyliuk-2003/Catalyst-Analytics.git
cd Catalyst-Analytics
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

### Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Run TypeScript project builds and create the production bundle |
| `npm run preview` | Preview the production bundle locally |
| `npm run lint` | Check source files with Oxlint |
| `npm run format` | Format project files with Prettier |
| `npm run format:check` | Check formatting without changing files |

---

## 📁 Project structure

```text
src/
├── assets/                  # Shared images and icons
├── components/
│   ├── HeaderPage/          # Site header and navigation
│   ├── FooterPage/          # Site footer
│   └── MainPage/
│       ├── HeroPage/        # Landing page sections
│       ├── ServicesPage/    # Services and industries
│       ├── Portfolio/       # Case studies and project details
│       ├── AboutUsPage/     # Company information
│       ├── Career/          # Job listings and detail pages
│       └── ContactUs/       # Contact page and form
├── data/                    # Shared service, project, and job data
├── App.tsx                  # Shared application shell
├── index.css                # Global styles and design variables
├── reset.css                # Browser style reset
└── main.tsx                 # React entry point and router
```

---

## 👤 Author

**RVasyliuk-2003** · [GitHub](https://github.com/RVasyliuk-2003)
