# ⚡ Performance Guidelines

Panduan lengkap untuk optimasi performa LokalVerse 2.0.

## 🎯 Performance Targets

### Core Web Vitals
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1

### Additional Metrics
- **FCP (First Contentful Paint)**: < 1.8s
- **TTI (Time to Interactive)**: < 3.8s
- **TBT (Total Blocking Time)**: < 200ms
- **SI (Speed Index)**: < 3.4s

### Lighthouse Scores
- **Performance**: > 90
- **Accessibility**: > 95
- **Best Practices**: > 95
- **SEO**: > 95

## 🚀 Optimization Strategies

### 1. Bundle Optimization

#### Code Splitting
```javascript
// Dynamic imports
const LazyComponent = lazy(() => import('./LazyComponent'));

// Route-based splitting
const routes = [
  {
    path: '/storycrafter',
    component: lazy(() => import('./pages/StoryCrafter'))
  }
];
```

#### Tree Shaking
```javascript
// Import only what you need
import { debounce } from 'lodash-es';
// Instead of
import _ from 'lodash';
```

#### Bundle Analysis
```bash
# Analyze bundle size
npm run build
npm run analyze

# Check for duplicates
npm run check-duplicates
```

### 2. Image Optimization

#### Responsive Images
```html
<picture>
  <source media="(min-width: 768px)" srcset="image-large.webp">
  <source media="(min-width: 480px)" srcset="image-medium.webp">
  <img src="image-small.webp" alt="Description" loading="lazy">
</picture>
```

#### Lazy Loading
```html
<img src="image.jpg" alt="Description" loading="lazy" decoding="async">
```

#### Image Formats
- **WebP**: Primary format
- **AVIF**: Next-gen format
- **JPEG**: Fallback
- **PNG**: For transparency

### 3. CSS Optimization

#### Critical CSS
```html
<style>
  /* Critical CSS inline */
  .hero { display: block; }
</style>
```

#### CSS Purging
```javascript
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{html,js}'],
  // Purge unused CSS
}
```

#### CSS Minification
```javascript
// postcss.config.js
module.exports = {
  plugins: [
    require('cssnano')({
      preset: 'default',
    }),
  ],
}
```

### 4. JavaScript Optimization

#### Minification
```javascript
// vite.config.js
export default defineConfig({
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
})
```

#### Compression
```javascript
// Enable gzip compression
// Server configuration
```

#### Caching
```javascript
// Service Worker
self.addEventListener('fetch', event => {
  if (event.request.destination === 'image') {
    event.respondWith(
      caches.match(event.request)
        .then(response => response || fetch(event.request))
    );
  }
});
```

### 5. Network Optimization

#### Preloading
```html
<link rel="preload" href="/fonts/space-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/images/hero.webp" as="image">
```

#### Prefetching
```html
<link rel="prefetch" href="/pages/storycrafter.html">
```

#### DNS Prefetch
```html
<link rel="dns-prefetch" href="//fonts.googleapis.com">
<link rel="dns-prefetch" href="//www.google-analytics.com">
```

## 📊 Performance Monitoring

### Real User Monitoring (RUM)
```javascript
// Performance observer
const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    if (entry.entryType === 'largest-contentful-paint') {
      console.log('LCP:', entry.startTime);
    }
  }
});
observer.observe({entryTypes: ['largest-contentful-paint']});
```

### Core Web Vitals
```javascript
// Measure Core Web Vitals
import {getCLS, getFID, getFCP, getLCP, getTTFB} from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

### Custom Metrics
```javascript
// Custom performance metrics
const startTime = performance.now();
// ... code execution ...
const endTime = performance.now();
console.log('Execution time:', endTime - startTime);
```

## 🔧 Performance Tools

### Development Tools
- **Chrome DevTools**: Performance tab
- **Lighthouse**: Performance auditing
- **WebPageTest**: Real-world testing
- **GTmetrix**: Performance analysis

### Build Tools
- **Vite**: Fast build tool
- **Rollup**: Module bundler
- **Terser**: JavaScript minifier
- **CSSnano**: CSS minifier

### Monitoring Tools
- **Google Analytics**: User metrics
- **Plausible**: Privacy-focused analytics
- **Sentry**: Error tracking
- **New Relic**: APM monitoring

## 📱 Mobile Optimization

### Touch Optimization
```css
/* Touch-friendly buttons */
.btn {
  min-height: 44px;
  min-width: 44px;
  touch-action: manipulation;
}
```

### Viewport Configuration
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
```

### Mobile-First CSS
```css
/* Mobile-first approach */
.container {
  padding: 1rem;
}

@media (min-width: 768px) {
  .container {
    padding: 2rem;
  }
}
```

## 🌐 CDN Optimization

### Static Assets
```html
<!-- Use CDN for libraries -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.2/dist/gsap.min.js"></script>
```

### Image CDN
```html
<!-- Optimized image delivery -->
<img src="https://cdn.lokalverse.com/images/hero.webp" alt="Hero image">
```

### Font CDN
```html
<!-- Google Fonts with display=swap -->
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
```

## 🔄 Caching Strategy

### Browser Caching
```javascript
// Cache static assets
const CACHE_NAME = 'lokalverse-v1';
const urlsToCache = [
  '/',
  '/src/index.css',
  '/src/main.js',
  '/manifest.json'
];
```

### Service Worker
```javascript
// Service worker for caching
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});
```

### HTTP Caching
```javascript
// Server headers
Cache-Control: public, max-age=31536000
ETag: "version-hash"
Last-Modified: "date"
```

## 📈 Performance Budget

### Bundle Size Limits
- **JavaScript**: < 500KB
- **CSS**: < 100KB
- **Images**: < 1MB total
- **Fonts**: < 200KB

### Resource Limits
- **Total Requests**: < 50
- **Critical Resources**: < 10
- **Third-party Scripts**: < 5
- **External Domains**: < 10

### Performance Budget
```javascript
// performance-budget.json
{
  "budget": [
    {
      "path": "/*",
      "timings": [
        {
          "metric": "first-contentful-paint",
          "budget": 1800
        },
        {
          "metric": "largest-contentful-paint",
          "budget": 2500
        }
      ],
      "resourceSizes": [
        {
          "resourceType": "script",
          "budget": 500
        },
        {
          "resourceType": "stylesheet",
          "budget": 100
        }
      ]
    }
  ]
}
```

## 🧪 Performance Testing

### Automated Testing
```bash
# Run performance tests
npm run test:performance

# Lighthouse CI
npm run lighthouse:ci

# Bundle analysis
npm run analyze:bundle
```

### Manual Testing
- **Chrome DevTools**: Performance tab
- **Lighthouse**: Performance audit
- **WebPageTest**: Real-world testing
- **GTmetrix**: Performance analysis

### Continuous Monitoring
```yaml
# .github/workflows/performance.yml
name: Performance Tests
on: [push, pull_request]
jobs:
  performance:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run Lighthouse CI
        run: npm run lighthouse:ci
```

## 🎯 Performance Checklist

### Development
- [ ] Code splitting implemented
- [ ] Lazy loading enabled
- [ ] Images optimized
- [ ] CSS purged
- [ ] JavaScript minified
- [ ] Bundle size monitored

### Production
- [ ] CDN configured
- [ ] Caching headers set
- [ ] Compression enabled
- [ ] Service worker active
- [ ] Performance monitoring
- [ ] Error tracking

### Monitoring
- [ ] Core Web Vitals tracked
- [ ] Real user monitoring
- [ ] Performance budgets
- [ ] Error rates monitored
- [ ] User experience metrics
- [ ] Performance alerts

## 📊 Performance Metrics

### Key Metrics
- **Page Load Time**: < 3s
- **Time to Interactive**: < 3.8s
- **First Contentful Paint**: < 1.8s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

### Business Metrics
- **Bounce Rate**: < 40%
- **Session Duration**: > 2 minutes
- **Page Views per Session**: > 3
- **Conversion Rate**: > 5%
- **User Satisfaction**: > 4.5/5

---

<div align="center">
  <p>⚡ Performance is a feature</p>
  <p>Every millisecond counts</p>
</div>
