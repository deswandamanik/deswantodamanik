# Deployment Guide - PWA Profile

## Prerequisites

- Node.js 14+
- npm or yarn
- GitHub account

## Build Process

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Output: ./build/ directory
```

## Deployment Options

### Option 1: GitHub Pages (Recommended)

1. Install `gh-pages`:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "homepage": "https://deswandamanik.github.io",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

3. Deploy:
```bash
npm run deploy
```

### Option 2: Vercel (Easiest)

1. Push code to GitHub
2. Connect GitHub repo to Vercel
3. Vercel auto-deploys on push

### Option 3: Netlify

1. Connect GitHub repo to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`

## Verification

After deployment:

1. **PWA Installability**
   - Check manifest.json loads
   - Verify HTTPS (required for PWA)
   - Test "Install app" on mobile

2. **Service Worker**
   - Check DevTools → Application → Service Workers
   - Verify offline functionality

3. **Performance**
   - Run Lighthouse audit
   - Target: 90+ score

## Environment Variables

Create `.env` file (not committed):
```
REACT_APP_API_URL=https://api.example.com
```

## Monitoring

### GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy PWA

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./build
```

## Troubleshooting

### Service Worker not registering
- Check HTTPS (required for PWA)
- Verify manifest.json path
- Clear browser cache

### Not installable
- Check manifest.json validity
- Ensure minimum requirements met (icons, theme color)
- Test on Chrome/Firefox mobile

### Offline not working
- Verify service-worker.js is public
- Check cache strategy in service worker
- Test in DevTools with offline mode
