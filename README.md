# EduSelect — College Discovery & Comparison Platform

## Overview

EduSelect is a full-stack college discovery platform that helps students research and shortlist institutions across India. It brings college profiles, fees, ratings, placement outcomes, and comparisons into one focused workspace, reducing the friction of evaluating options across scattered sources. The application is designed for students and families making informed higher-education decisions.

## Features

- Search colleges by name, location, type, or description
- Filter results by city, institution type, fees, and minimum rating
- Sort and browse paginated results in grid or list layouts
- Explore detailed profiles covering courses, facilities, placements, galleries, and reviews
- Compare up to three colleges across ranking, fees, ratings, packages, and placement rates
- Save colleges to an authenticated, database-backed shortlist
- Review saved colleges, active comparisons, and rating-based recommendations in a protected dashboard
- Access practical college shortlisting and admissions resources

## Tech Stack

- **Frontend:** Next.js 15 App Router, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lucide React
- **Backend:** Next.js Route Handlers, Prisma ORM
- **Database:** PostgreSQL
- **Authentication:** Clerk
- **Deployment:** Next.js production build with `npm run build` and `npm start`; no provider-specific deployment configuration is included

## Screenshots

### Home Page
(Add screenshot)

### Dashboard
(Add screenshot)

## Getting Started

### Prerequisites

- Node.js and npm
- PostgreSQL database
- Clerk application credentials

```bash
git clone https://github.com/Sarvxsh555/EduSelect.git
cd EduSelect
npm install
cp .env.example .env.local
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Configure these values in `.env.local`:

```env
DATABASE_URL=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/login
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/signup
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/dashboard
```

## Project Structure

```text
EduSelect/
├── src/
│   ├── app/          # Pages, layouts, middleware-driven routes, and APIs
│   ├── components/   # College, comparison, layout, shared, and UI components
│   ├── data/         # Static supporting content
│   ├── hooks/        # Client-side state utilities
│   ├── lib/          # Prisma client and shared helpers
│   ├── prisma/       # Schema, migrations, and seed data
│   ├── services/     # College queries and saved-college workflows
│   └── types/        # TypeScript domain models
├── package.json
└── next.config.ts
```

## Key Learnings

- Full-stack development with the Next.js App Router
- REST-style API design with filtering, sorting, and pagination
- Relational database modeling and migrations with Prisma
- Authentication, protected routes, and user-specific authorization
- Persistent server-side shortlists and client-side comparison state
- Responsive, reusable component design with production build validation

## Author

**Sarvxsh555**  
[GitHub](https://github.com/Sarvxsh555) · [Email](mailto:sarveshvaranarun@gmail.com)
