# MiniApps123 — Telegram Mini App starter

A small React + Vite starter designed to run inside Telegram.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy on Vercel
1. Import this repository into Vercel.
2. Framework preset: Vite.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Deploy and copy the HTTPS deployment URL.

## Connect to Telegram
In @BotFather, use `/setmenubutton`, choose your bot, configure the button text, and enter the deployed HTTPS URL. You can also configure a Main Mini App through BotFather's app settings.

## Security
Do not put the bot token in frontend code, GitHub files, or Vite environment variables prefixed with `VITE_`. Telegram `initDataUnsafe` is displayed only for this UI demo; any server-side authentication must validate the raw `Telegram.WebApp.initData` using Telegram's documented validation procedure.
