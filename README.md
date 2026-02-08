# Ilias Anouar Portfolio & CMS

A high-performance, bilingual (English/French) professional portfolio for a Full Stack Developer, integrated with a custom Admin Dashboard (CMS) for effortless content management.

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, shadcn/ui, Framer Motion, TanStack Query.
- **Backend:** Node.js, Express.js, TypeScript.
- **Database:** PostgreSQL, Drizzle ORM.
- **Authentication:** Passport.js, bcryptjs.

## Requirements

- **Node.js:** >= 18
- **PostgreSQL:** >= 14

## Installation

1.  **Clone the repository**
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Set up environment variables:**
    Copy `.env.example` to `.env` and fill in your details.
4.  **Database Migration:**
    ```bash
    npm run db:push
    ```
5.  **Start development server:**
    ```bash
    npm run dev
    ```

## Environment Variables

| Variable          | Description                                   |
| ----------------- | --------------------------------------------- |
| `PORT`            | Port for the Express server (default: 5000).  |
| `NODE_ENV`        | Environment mode (development/production).    |
| `DATABASE_URL`    | PostgreSQL connection string.                 |
| `SESSION_SECRET`  | Secret key for session management.            |
| `JWT_SECRET`      | Secret key for JWT (if used).                 |
| `ADMIN_EMAIL`     | Default admin email for seeding.              |
| `ADMIN_PASSWORD`  | Default admin password for seeding.           |
| `FRONTEND_URL`    | URL for the frontend application.             |

## Admin Dashboard

Access the admin dashboard at `/admin/login`. Default credentials (if seeded):
- **Username:** `admin`
- **Password:** `ilan2001`

The dashboard allows managing:
- **Projects:** Create, edit, and delete portfolio projects.
- **Skills:** Manage skill categories and proficiency levels.
- **Experience:** Track and display professional history.
- **Messages:** View and manage contact form submissions.

## Security Notes

- **Password Hashing:** All passwords are hashed using bcryptjs before storage.
- **Session Security:** Secure sessions are used for admin authentication.
- **Validation:** Request data is validated using Zod schemas.

## Future Improvements

- [ ] Add SEO metadata for better search engine ranking.
- [ ] Implement a blog or articles section.
- [ ] Integrate real-time visitor analytics.
- [ ] Add support for multiple admin users with different roles.
