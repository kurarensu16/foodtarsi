# FoodTarsi

A food delivery frontend application built with React, TypeScript, and Vite.

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite 5
- **Routing**: React Router v6
- **Styling**: Tailwind CSS v3 (Material Design 3 tokens)
- **Icons**: Font Awesome 6 (Free)
- **Font**: Plus Jakarta Sans (Google Fonts)
- **Images**: Unsplash

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (port 5173) |
| `npm run build` | TypeScript check + production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

## Pages

| Route | Page |
|-------|------|
| `/` | Onboarding / Welcome |
| `/login` | Login |
| `/register` | Sign up |
| `/home` | Main feed with restaurants |
| `/cart` | Shopping cart |
| `/checkout` | Order checkout |
| `/orders` | Order history |
| `/success` | Order confirmation |
| `/tracking` | Order tracking |
| `/search` | Search restaurants & menu |
| `/profile` | User profile |
| `/profile/edit` | Edit profile |
| `/profile/addresses` | Saved addresses |
| `/profile/payment` | Payment methods |
| `/profile/notifications` | Notification preferences |
| `/profile/help` | Help & Support |
| `/restaurant/:name` | Restaurant menu |
| `/menu-item/:id` | Menu item details |

## Architecture

- **Components**: Reusable UI in `src/components/`
- **Pages**: Route pages in `src/pages/`
- **Contexts**: Auth and cart state in `src/contexts/`
- **Utils**: Storage, search, notifications, cache in `src/utils/`
- **Data**: Mock data and config in `src/data/`

## Local Testing on Mobile

```bash
# Expose dev server via Cloudflare Tunnel
cloudflared tunnel --url http://localhost:5173
```

**Test accounts:**

| Email | Password |
|-------|----------|
| `user@foodtarsi.com` | `password123` |
| `caloy@gmail.com` | `password123` |
| `test@test.com` | `test123` |
