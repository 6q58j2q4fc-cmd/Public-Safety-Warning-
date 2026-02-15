# Public Safety Warning - Revaz Shmertz

A public safety information website providing documented criminal records and safety warnings based on official court documents and investigative reports.

## Overview

This website serves as a public safety resource, presenting information about Revaz Shmertz based on official court documents, criminal records, and credible news sources. The site includes features for reporting sightings and sharing safety information with the public.

## Features

- **Individual Profile**: Comprehensive criminal record and personal information
- **Safety Warnings**: Critical safety concerns and public advisories
- **Sighting Reports**: Secure, anonymous reporting system for public sightings
- **Associated Entities**: Information about related companies and business entities
- **Source Documentation**: Links to official court documents and news sources
- **Downloadable Flyer**: PDF flyer for offline distribution

## Technology Stack

### Frontend
- React 19 with TypeScript
- Vite for build tooling
- TailwindCSS for styling
- Radix UI component library
- Framer Motion for animations

### Backend
- Express.js server
- tRPC for type-safe API
- Drizzle ORM (MySQL support)
- OAuth authentication via Manus
- JWT session management

## Quick Start

### Prerequisites
- Node.js 22.x or higher
- pnpm package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/6q58j2q4fc-cmd/Public-Safety-Warning-.git
cd Public-Safety-Warning-

# Install dependencies
pnpm install

# Create .env file
cp .env.example .env

# Start development server
pnpm dev
```

The application will be available at `http://localhost:3000`

### Environment Variables

Create a `.env` file with the following variables:

```env
NODE_ENV=development
VITE_APP_ID=public-safety-warning
VITE_OAUTH_PORTAL_URL=https://oauth.manus.im
JWT_SECRET=your-secure-random-secret
OAUTH_SERVER_URL=https://oauth.manus.im
DATABASE_URL=mysql://user:password@host:port/database (optional)
```

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions to various hosting platforms including:

- Render.com (recommended)
- Railway.app
- Fly.io
- Docker containers

### One-Click Deploy

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

## Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm check` - Type check
- `pnpm format` - Format code with Prettier
- `pnpm test` - Run tests
- `pnpm db:push` - Run database migrations

## Project Structure

```
.
├── client/              # Frontend React application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   └── lib/         # Utilities and configurations
│   └── public/          # Static assets
├── server/              # Backend Express server
│   ├── _core/           # Core server functionality
│   ├── routers.ts       # tRPC routers
│   └── db.ts            # Database operations
├── drizzle/             # Database schema and migrations
└── shared/              # Shared types and constants
```

## Database (Optional)

The application can run without a database. To enable database features:

1. Set up a MySQL database
2. Configure `DATABASE_URL` in `.env`
3. Run migrations: `pnpm db:push`

## Security

- All form submissions are encrypted
- JWT-based session management
- OAuth integration for authentication
- Anonymous reporting supported
- Secure environment variable handling

## Legal Notice

This website presents information based on publicly available court documents, criminal records, and credible news sources. All information is documented and sourced from official records.

## License

MIT License - See LICENSE file for details

## Contributing

Contributions are welcome. Please ensure all information added is properly sourced and documented.

## Support

For issues or questions, please open an issue on GitHub.

---

**Last Updated**: February 2026
