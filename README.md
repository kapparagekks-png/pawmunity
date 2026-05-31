# 🐾 Pawmunity

A full-featured pet & animal community platform — think Instagram for pet owners, breeders, vets, and farmers.

## Features

- **Social Feed** — share photos, like & comment, stories, explore grid
- **Vet Booking** — browse vets by specialty, book appointments, get email confirmations
- **Pet Market** — buy/adopt dogs, cats, livestock, birds, horses, fish
- **Pet Products** — shop with a full cart + Stripe checkout
- **Messaging** — DMs between users
- **Roles** — Pet Owner, Veterinarian, Pet Seller, Product Seller
- **Admin Panel** — moderation dashboard for users, posts, orders, bookings

## Tech Stack

| Layer | Service |
|---|---|
| Auth & Database | Firebase Auth + Firestore |
| Image Uploads | Cloudinary |
| Payments | Stripe (serverless via Netlify Functions) |
| Emails | EmailJS |
| Hosting | Netlify |
| UI | Tailwind CSS + Font Awesome |

## Quick Start

1. Clone this repo
2. Follow **[SETUP.md](./SETUP.md)** to connect Firebase, Stripe, Cloudinary, and EmailJS
3. Deploy to Netlify (drag-and-drop or CLI)

```bash
netlify deploy --prod
```

## Project Structure

```
pawmunity/
├── index.html                         # Main app (single-page)
├── admin.html                         # Admin / moderation panel
├── netlify.toml                       # Netlify deployment config
├── SETUP.md                           # Full setup guide
└── netlify/
    └── functions/
        ├── create-payment-intent.js   # Stripe serverless function
        └── package.json
```

## Screenshots

> Open `index.html` locally or visit the Netlify deployment URL.

## License

MIT
