# Jotify Litedesk

A personalized litedesk gateway for Jotify ecosystem.

[中文说明](README.zh-CN.md)

## Configuration

Modify `config.yaml` to customize site title, description, favicon, logo, friendship links, folders, and apps.
1. Place custom icons/logos in the `assets/` directory.
2. Run `npm run init` to compile configuration and sync assets.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Initialize configurations:
   ```bash
   npm run init
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to view locally.

## Deploy

### Vercel
1. Connect repository on Vercel dashboard.
2. Keep all settings default (Build Command and Output Directory are auto-configured).

### Cloudflare Pages
1. Create a Pages project on Cloudflare connected to Git.
2. Framework preset: `Next.js (Static HTML Export)`.
3. Keep other settings default (Build Command and Destination Directory are auto-configured).
