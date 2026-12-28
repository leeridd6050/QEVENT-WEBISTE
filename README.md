# Q Events & Weddings — Full-Stack React + Express Clone

A full-stack luxury wedding & celebration planning web application inspired by [qeventsandweddings.com](https://www.qeventsandweddings.com/), crafted in **React + Vite** (client) and **Node.js + Express** (server), styled with your custom lavender, plum, berry, blush, apricot, and champagne palette.

## Color Palette
| Swatch | Role |
| :--- | :--- |
| `#AD9AE0` | Soft Lavender / Lilac accents, borders & washes |
| `#512C5F` | Deep Royal Plum primary headings, dark bands & footer |
| `#9A4969` | Dusty Berry secondary accents, eyebrows & hover states |
| `#EC9B9F` | Blush Petal romantic highlights & spotlight surfaces |
| `#F4AB6A` | Warm Apricot luxury gold-substitute accents & CTAs |
| `#F7DDB0` | Soft Champagne Cream warm canvas & inverse typography |

## Project Structure
```text
d:\QEVENT WEBISTE/
├── package.json         # Root scripts
├── server/              # Express REST API + atomic JSON persistence
│   ├── index.js
│   ├── db/
│   │   ├── database.js
│   │   └── seed.js
│   ├── routes/
│   │   ├── content.js   # /api/overview, /services, /work, /testimonials, /blogs, /faqs
│   │   ├── inquiries.js # POST public / GET,PATCH,DELETE admin
│   │   ├── newsletter.js
│   │   └── admin.js     # HMAC token login + studio dashboard
│   └── middleware/
│       ├── auth.js
│       └── errorHandler.js
└── client/              # React 18 + React Router + Vite
    ├── public/images/   # Cohesive palette-matched editorial imagery
    └── src/
        ├── api/client.js
        ├── context/ModalContext.jsx
        ├── components/  # Navbar, Footer, ConsultationModal, ScrollReveal, OrnamentalDivider
        ├── pages/       # Home, About, Services, OurWork, WorkDetail, Testimonials, Blogs, BlogDetail, Connect, Admin (Studio Portal)
        └── styles/      # tokens.css & global.css
```

## Quick Start

### Development (two terminals)
```powershell
# Terminal 1 — Express API (port 5000)
node server/index.js

# Terminal 2 — React Vite Dev Server (port 5173, proxies /api -> :5000)
npm.cmd run dev --prefix client
```

### Production Build (single server)
```powershell
npm.cmd run build
node server/index.js
```
Open **http://localhost:5000** — Express serves both the REST API and the built React client.

## Studio Portal (Admin)
Visit `/studio` (or click **Studio Portal** in the footer) to view inquiries, update statuses (`new` → `contacted` → `booked` → `archived`), inspect newsletter subscribers, and moderate couple testimonials.
- Default demo passcode: `qevents2006` (override via `ADMIN_PASSWORD` in `server/.env`).

## Key API Endpoints
- `GET /api/health`
- `GET /api/overview`
- `GET /api/services?category=`
- `GET /api/work?category=&q=` · `GET /api/work/:slug`
- `GET /api/testimonials` · `POST /api/testimonials`
- `GET /api/blogs?category=&q=` · `GET /api/blogs/:slug`
- `GET /api/faqs`
- `POST /api/inquiries` (public) · `GET/PATCH/DELETE /api/inquiries` (admin)
- `POST /api/newsletter` (public) · `GET /api/newsletter` (admin)
- `POST /api/admin/login` · `GET /api/admin/dashboard` (admin)
