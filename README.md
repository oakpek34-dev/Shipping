# Outbound (working name)

Multi-channel shipping platform for US e-commerce sellers: import orders from any channel, compare carrier rates, print labels.

## Run locally

```bash
cp .env.example .env   # fill in DATABASE_URL and APP_ENCRYPTION_KEY
npm install
npx prisma migrate deploy
npm run dev
```

Project notes are kept in Turkish in `NOTLAR.md`.
