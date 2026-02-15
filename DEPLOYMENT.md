# Deployment Guide

This document provides instructions for deploying the Public Safety Warning website to various hosting platforms.

## Quick Deploy Options

### Option 1: Render.com (Recommended - Free Tier Available)

Render.com offers free hosting for web services with automatic deployments from GitHub.

**Steps:**

1. Go to [render.com](https://render.com) and sign up/login
2. Click "New +" and select "Web Service"
3. Connect your GitHub account and select this repository
4. Configure the service:
   - **Name**: public-safety-warning
   - **Environment**: Node
   - **Build Command**: `pnpm install && pnpm build`
   - **Start Command**: `pnpm start`
   - **Instance Type**: Free
5. Add environment variables:
   - `VITE_APP_ID`: public-safety-warning
   - `VITE_OAUTH_PORTAL_URL`: https://oauth.manus.im
   - `JWT_SECRET`: (generate a secure random string)
   - `OAUTH_SERVER_URL`: https://oauth.manus.im
6. Click "Create Web Service"

Your site will be live at: `https://public-safety-warning.onrender.com`

### Option 2: Railway.app (Easy Deployment)

Railway offers simple deployment with automatic HTTPS.

**Steps:**

1. Go to [railway.app](https://railway.app) and sign up
2. Click "New Project" → "Deploy from GitHub repo"
3. Select this repository
4. Railway will auto-detect Node.js and deploy
5. Add environment variables in the Variables tab
6. Your site will be live with a railway.app domain

### Option 3: Fly.io (Global Edge Deployment)

**Steps:**

1. Install flyctl: `curl -L https://fly.io/install.sh | sh`
2. Login: `flyctl auth login`
3. Launch: `flyctl launch`
4. Deploy: `flyctl deploy`

### Option 4: Docker Container (Any Platform)

Build and run using Docker:

```bash
# Build the image
docker build -t public-safety-warning .

# Run the container
docker run -p 3000:3000 \
  -e VITE_APP_ID=public-safety-warning \
  -e VITE_OAUTH_PORTAL_URL=https://oauth.manus.im \
  -e JWT_SECRET=your-secret-key \
  -e OAUTH_SERVER_URL=https://oauth.manus.im \
  public-safety-warning
```

## Environment Variables Required

- `VITE_APP_ID`: Application identifier
- `VITE_OAUTH_PORTAL_URL`: OAuth portal URL (https://oauth.manus.im)
- `JWT_SECRET`: Secure random string for session encryption
- `OAUTH_SERVER_URL`: OAuth server URL (https://oauth.manus.im)
- `DATABASE_URL`: (Optional) MySQL connection string if using database features

## Database Setup (Optional)

If you want to enable database features:

1. Create a MySQL database (free options: PlanetScale, Railway, Render)
2. Set the `DATABASE_URL` environment variable
3. Run migrations: `pnpm db:push`

## Custom Domain

Most hosting platforms allow you to add a custom domain:

1. Purchase a domain from any registrar
2. Add the domain in your hosting platform's settings
3. Update DNS records as instructed by the platform

## Monitoring

All recommended platforms provide:
- Automatic HTTPS/SSL certificates
- Health monitoring
- Automatic restarts on failure
- Deployment logs
- Usage metrics

## Cost

- **Render.com Free Tier**: $0/month (sleeps after inactivity)
- **Railway Free Tier**: $5 credit/month
- **Fly.io Free Tier**: Limited free usage
- **Paid tiers**: Starting from $7-10/month for always-on hosting

## Support

For deployment issues, check the platform-specific documentation or contact their support teams.
