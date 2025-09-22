
# YC Directory

> **Hey! This is my learning project for Next.js.**

`yc_directory` is a platform where you can share your startup ideas by logging in, and also explore startup ideas shared by others. This project is built to learn and experiment with modern web technologies and best practices in Next.js.

## Features

- **Share Startup Ideas:** Log in and post your own startup ideas.
- **Browse Ideas:** See what other people are building and get inspired.
- **Authentication:** Secure login using GitHub (via NextAuth.js).
- **Sanity Database:** All ideas and user data are stored and managed with Sanity.
- **Parallel Data Fetching:** Uses Next.js's parallel fetching and Partial Pre-rendering (PPR) for fast, modern data loading.
- **Error Monitoring:** Integrated Sentry for real-time error and bug tracking from users.
- **Modern Next.js Features:** Implements many of the latest features from Next.js for performance and developer experience.

## Tech Stack

- **Next.js** (App Router, PPR, parallel fetching)
- **Sanity** (Headless CMS/database)
- **Auth.js** (Authentication with GitHub provider)
- **Sentry** (Error and bug monitoring)
- **Tailwind CSS** (Styling)

---

This project is a playground for learning, experimenting, and building something useful. Feel free to explore, contribute, or use it as inspiration for your own projects!


## Environment Variables

This project uses a `.env.local` file for sensitive configuration. Below are the variables and their purposes:

| Variable | Description |
|----------|-------------|
| `AUTH_SECRET` | Secret key for NextAuth.js authentication. |
| `AUTH_GITHUB_ID` | GitHub OAuth App Client ID for authentication. |
| `AUTH_GITHUB_SECRET` | GitHub OAuth App Client Secret for authentication. |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID (public, used by frontend and backend). |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset name (public). |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity API version (public). |
| `SANITY_TOKEN` | Sanity API token for server-side operations (keep secret). |
| `SENTRY_AUTH_TOKEN` | Sentry authentication token for error monitoring and reporting. |

**Note:** Never commit your real secrets to public repositories. The above values are for local development and should be kept private.
