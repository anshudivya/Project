# PhoolAura Backend — Setup Guide

## 1. Install dependencies

```bash
cd server
npm install
```

## 2. Create your .env file

```bash
cp .env.example .env
```

Edit `.env` — at minimum set a strong `JWT_SECRET`. The app works without Google OAuth credentials (just disable that tab in the UI or leave it for later).

## 3. Seed the database

Run once to populate the 12 products:

```bash
node db/seed.js
```

## 4. Start the server

Development (auto-restarts on changes):
```bash
npm run dev
```

Production:
```bash
npm start
```

Server runs at **http://localhost:4000**

---

## Google OAuth Setup (optional)

1. Go to https://console.cloud.google.com
2. Create a project → **APIs & Services** → **Credentials**
3. Click **Create Credentials** → **OAuth 2.0 Client IDs**
4. Application type: **Web application**
5. Add Authorised redirect URI: `http://localhost:4000/api/auth/google/callback`
6. Copy **Client ID** and **Client Secret** into your `.env`

---

## Phone OTP Setup (production)

Currently OTPs are printed to the **server console** — look for:
```
📱 OTP for +91...: 123456  (valid 10 min)
```

To send real SMS, add Twilio to `server/routes/auth.js`:

```bash
npm install twilio
```

```js
const twilio = require('twilio')
const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN)

await client.messages.create({
  body: `Your PhoolAura OTP: ${otp}`,
  from: process.env.TWILIO_FROM,
  to: phone,
})
```

---

## Make yourself admin

After registering your account, open the SQLite database and run:

```bash
node -e "
const { getDb } = require('./db/database');
getDb().prepare(\"UPDATE users SET role='admin' WHERE email=?\").run('your@email.com');
console.log('Done');
"
```

Then log out and back in — the Admin link appears in the navbar.

---

## API Reference

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | /api/auth/register | — | Register with email+password |
| POST | /api/auth/login | — | Login with email+password |
| GET | /api/auth/google | — | Start Google OAuth flow |
| POST | /api/auth/phone/send-otp | — | Send OTP to phone |
| POST | /api/auth/phone/verify-otp | — | Verify OTP, get token |
| GET | /api/auth/me | Bearer | Get current user |
| GET | /api/products | — | List all active products |
| GET | /api/products/:id | — | Get single product |
| POST | /api/products | Admin | Add product |
| PUT | /api/products/:id | Admin | Edit product |
| DELETE | /api/products/:id | Admin | Remove product |
| POST | /api/orders | Bearer | Place order |
| GET | /api/orders/mine | Bearer | My orders |
| GET | /api/orders | Admin | All orders |
| PATCH | /api/orders/:id/status | Admin | Update order status |
