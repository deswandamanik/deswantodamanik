# Professional Profile - PWA

Security & Infrastructure Engineer profile website. Built with React + PWA support.

## Quick Start

```bash
npm install
npm start
```

Open http://localhost:3000

## Build

```bash
npm run build
```

## Customize

Edit `src/components/Profile.js` to update:
- Name, role, bio
- Skills
- Contact links

## Deploy

### GitHub Pages
```bash
npm install --save-dev gh-pages
npm run build
npx gh-pages -d build
```

### Vercel
Connect repo to [vercel.com](https://vercel.com) - auto-deploys on push.

### Netlify
Connect repo to [netlify.com](https://netlify.com) - set build to `npm run build` and publish to `build`.

## PWA Features

- **Offline Support**: Works without internet via Service Worker
- **Installable**: "Add to Home Screen" on mobile
- **Fast**: ~100KB bundle size
- **Responsive**: Works on all devices

## File Structure

```
src/
├── components/Profile.js    # Profile component
├── App.js                   # Root
└── index.js                 # Entry

public/
├── index.html              # HTML
├── manifest.json           # PWA config
└── service-worker.js       # Offline support
```

## Environment

- React 18
- Node 14+

---

**Simple. Professional. Secure.**
