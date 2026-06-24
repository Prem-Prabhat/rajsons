# Rajsons Securities Limited — Website

Marketing and corporate website for **Rajsons Securities Limited**, a SEBI-registered stock broker and NSE member (established 1995). Built with the Next.js App Router, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org) (App Router, Turbopack)
- **Language:** TypeScript + React 19
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **Icons:** lucide-react
- **Contact form:** [Web3Forms](https://web3forms.com) (no backend required)
- **Call booking:** Zyncro embed

## Getting Started

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Copy the example file and fill in the values:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Yes (for contact form) | Free access key from [web3forms.com](https://web3forms.com). Submissions are emailed to the address you register there. |

To get the key: go to [web3forms.com](https://web3forms.com), enter the email where inquiries should arrive (e.g. `info@rajsons.online`), and they email you the access key instantly — no signup needed.

> **Note:** `.env.local` is gitignored. When deploying to Vercel, add the same variable under **Project Settings → Environment Variables**, otherwise the contact form will not work in production.

## Project Structure

```
src/
├── app/
│   ├── page.tsx            # Home page
│   ├── layout.tsx          # Root layout (Navbar, Footer, metadata)
│   ├── globals.css         # Tailwind theme + brand tokens + animations
│   ├── about-us/
│   ├── services/
│   ├── partner-us/
│   ├── downloads/
│   └── contact-us/         # Contact form (Web3Forms) + grievance matrix
└── components/
    ├── navbar.tsx
    ├── footer.tsx
    ├── live-dashboard.tsx  # Illustrative live-market demo widget
    └── zyncro-booking.tsx  # Floating call-booking widget
public/
└── files/                  # Regulatory PDFs / account-opening forms
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server (Turbopack) |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production build locally |
| `npm run lint` | Run ESLint |

## Deployment

The site is deployed on [Vercel](https://vercel.com). Push to the default branch to trigger a deployment. Remember to configure the environment variable(s) listed above in the Vercel dashboard.
