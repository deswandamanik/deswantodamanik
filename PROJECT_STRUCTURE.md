# Project Structure - PWA Profile

## Architecture Overview

```
src/
├── components/         # React Components
│   └── Profile.js     # Main profile component
├── services/          # Business Logic & Services
│   └── serviceWorker.js  # PWA offline support
├── App.js             # Root component
├── App.css            # Global styles
└── index.js           # Entry point

public/
├── index.html         # HTML template
├── manifest.json      # PWA manifest
└── service-worker.js  # Service worker script
```

## PWA Features

### 1. Service Worker (`src/services/serviceWorker.js`)
- Network-first strategy with cache fallback
- Automatic cache updates
- Offline support

### 2. Web App Manifest (`public/manifest.json`)
- App metadata (name, icons, theme)
- Installation settings
- Display mode: standalone

### 3. Offline Support
- Cached resources for offline access
- Graceful offline fallback UI
- Update notifications

## Development Workflow

1. **Local Development**
   ```bash
   npm start
   ```

2. **Build for Production**
   ```bash
   npm run build
   ```

3. **Test PWA Locally**
   - Use Chrome DevTools → Application tab
   - Check Service Worker status
   - Test offline mode

## Nicholas Saraev's Agent Harness Methodology

This project follows the **Agent Harness** pattern for AI-assisted development:

### Key Principles
1. **Declarative Capabilities** - Clear tool permissions
2. **High Information Density** - Minimal context switching
3. **Parallel Task Execution** - Independent agent work
4. **Token Efficiency** - Avoid large data dumps

### Task Parallelization
- PWA setup (service worker, manifest)
- Component development
- Styling & theme
- Testing & deployment

## Performance Optimization

- Service Worker caching strategy
- Code splitting via React
- Minimal dependencies
- Fast lighthouse score target

## Security Considerations

- No hardcoded credentials
- Environment variables for config
- Safe external API calls only
- CSP headers ready for deployment
