# Satpalsinh Rana

A modern, responsive developer portfolio built with **Next.js 16**, **React 19**, and **Tailwind CSS v4**. Features smooth Framer Motion animations and dark/light theme support with a clip-path reveal transition.

> **Live:** [satpal.cloud](https://www.satpal.cloud/)

---

## ✨ Sections

| Section            | Description                                       |
| ------------------ | ------------------------------------------------- |
| **Hero**           | Animated initials (Geist Pixel font), social links |
| **Stats**          | Key numbers at a glance                            |
| **Experience**     | Work history timeline                              |
| **Skills**         | Tech stack overview                                |
| **Projects**       | Highlighted project cards                          |
| **Articles**       | Latest posts    |
| **Education**      | Academic background                                |
| **Certifications** | Certificate cards with image modal                 |
| **Contact**        | Social links & CTA                                 |

The sticky header highlights the current section. Press <kbd>Ctrl K</kbd> or <kbd>⌘ K</kbd> to search sections, projects and certificates. Use the arrow keys to navigate, Enter to open a result and Escape to close the dialog.

The theme toggle uses a clip-path reveal in browsers with View Transitions support. Reduced motion preferences also apply to the hero and project catalog.

---

## 🛠️ Tech Stack

- **Framework** — Next.js 16 (App Router)
- **UI** — React 19, Tailwind CSS v4
- **Animations** — Framer Motion
- **Icons** — Lucide React
- **Fonts** — Geist Sans, Geist Mono, Geist Pixel Square
- **API** — (articles)
- **Package Manager** — Bun

---

## 🎨 Design Tokens

### Colors

| Token             | Light        | Dark         |
| ----------------- | ------------ | ------------ |
| `--background`    | `#f0f0ee`    | `#0a0a0a`    |
| `--foreground`    | `#171717`    | `#fafafa`    |
| `--border`        | `#d9d9d6`    | `#262626`    |
| `--accent`        | `#086c62`    | `#5eead4`    |

### Typography

| Font                | Usage               |
| ------------------- | ------------------- |
| Geist Sans          | Body / headings     |
| Geist Mono          | Code / monospace    |
| Geist Pixel Square  | Hero logo initials  |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 20.9
- **Bun** (recommended) or npm / yarn / pnpm

### Install & Run

```bash
# Clone the repository
git clone https://github.com/Satpal777/portfolio-2.0.git
cd portfolio-2.0

# Install dependencies
bun install      # or: npm install

# Start dev server
bun dev          # or: npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Environment Variables

Set `NEXT_PUBLIC_EMAIL` in `.env.local` to show the email links. Leave it unset to show only public profile links. The feed and GitHub links use these defaults:

```env
RSS_FEED_URL=https://blogs.satpal.cloud/rss.xml
NEXT_PUBLIC_GITHUB_URL=https://github.com/Satpal777
```

---

## 📂 Project Structure

```
portfolio/
├── app/
│   ├── api/articles/route.ts   # Bundled article snapshot
│   ├── globals.css             # Theme tokens & global styles
│   ├── layout.tsx              # Root layout (fonts, ThemeProvider)
│   └── page.tsx                # Home page (all sections)
├── components/
│   ├── header.tsx              # Sticky nav, scroll-spy, mobile dock
│   ├── hero.tsx                # Animated hero section
│   ├── stats.tsx               # Server-rendered stats
│   ├── experience.tsx          # Work experience timeline
│   ├── skills.tsx              # Skills grid
│   ├── projects.tsx            # Project showcase cards
│   ├── articles.tsx            # Blog articles (RSS)
│   ├── education.tsx           # Education section
│   ├── certifications.tsx      # Certs with image modal
│   ├── contact.tsx             # Contact & socials
│   ├── footer.tsx              # Footer
│   ├── search-modal.tsx        # ⌘K search
│   ├── theme-toggle.tsx        # Dark/light toggle
│   └── theme-provider.tsx      # next-themes wrapper
└── public/                     # Static assets & cert images
```

---

## 📜 Scripts

| Command          | Description            |
| ---------------- | ---------------------- |
| `bun dev`        | Start development server |
| `bun run build`  | Production build       |
| `bun start`      | Serve production build |
| `bun run lint`   | Run ESLint             |

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
