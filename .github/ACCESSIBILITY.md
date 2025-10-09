# ♿ Accessibility Guidelines

Panduan lengkap untuk membuat LokalVerse 2.0 yang dapat diakses oleh semua pengguna.

## 🎯 Accessibility Standards

### WCAG 2.1 Compliance
- **Level A**: Minimum requirements
- **Level AA**: Standard compliance (target)
- **Level AAA**: Enhanced compliance (aspirational)

### Key Principles
1. **Perceivable**: Information must be presentable to users
2. **Operable**: Interface components must be operable
3. **Understandable**: Information and UI operation must be understandable
4. **Robust**: Content must be robust enough for assistive technologies

## 🔍 Accessibility Checklist

### Visual Accessibility
- [ ] Color contrast ratio ≥ 4.5:1 (AA)
- [ ] Color contrast ratio ≥ 7:1 (AAA)
- [ ] No color-only information
- [ ] Text resizable up to 200%
- [ ] Focus indicators visible
- [ ] High contrast mode support

### Motor Accessibility
- [ ] Keyboard navigation support
- [ ] Touch targets ≥ 44px
- [ ] No hover-only interactions
- [ ] Sufficient time limits
- [ ] No seizure-inducing content
- [ ] Accessible form controls

### Cognitive Accessibility
- [ ] Clear navigation structure
- [ ] Consistent UI patterns
- [ ] Error messages helpful
- [ ] Instructions clear
- [ ] No auto-playing media
- [ ] Reading level appropriate

### Auditory Accessibility
- [ ] Captions for videos
- [ ] Transcripts for audio
- [ ] Visual alerts for sounds
- [ ] No audio-only information
- [ ] Volume controls available
- [ ] Hearing aid compatible

## 🎨 Visual Design

### Color Contrast
```css
/* Ensure sufficient contrast */
.text-primary {
  color: #ffffff; /* White text */
  background-color: #0a0a0a; /* Dark background */
  /* Contrast ratio: 21:1 (AAA) */
}

.text-secondary {
  color: #a855f7; /* Purple text */
  background-color: #1a1a1a; /* Dark background */
  /* Contrast ratio: 4.5:1 (AA) */
}
```

### Focus Indicators
```css
/* Visible focus indicators */
.focus-visible {
  outline: 2px solid #8b5cf6;
  outline-offset: 2px;
  border-radius: 4px;
}

/* Remove default focus */
.focus-visible:focus {
  outline: none;
}

/* Custom focus styles */
.btn:focus-visible {
  box-shadow: 0 0 0 2px #8b5cf6;
  border-color: #8b5cf6;
}
```

### Text Sizing
```css
/* Responsive text sizing */
.text-responsive {
  font-size: clamp(1rem, 2.5vw, 1.5rem);
  line-height: 1.6;
}

/* Large text support */
@media (prefers-reduced-motion: no-preference) {
  .text-responsive {
    font-size: clamp(1.2rem, 3vw, 2rem);
  }
}
```

## ⌨️ Keyboard Navigation

### Tab Order
```html
<!-- Logical tab order -->
<nav>
  <a href="#home" tabindex="0">Home</a>
  <a href="#features" tabindex="0">Features</a>
  <a href="#about" tabindex="0">About</a>
</nav>
```

### Skip Links
```html
<!-- Skip to main content -->
<a href="#main-content" class="skip-link">
  Skip to main content
</a>

<style>
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: #8b5cf6;
  color: white;
  padding: 8px;
  text-decoration: none;
  z-index: 1000;
}

.skip-link:focus {
  top: 6px;
}
</style>
```

### Keyboard Shortcuts
```javascript
// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  // Alt + M: Skip to main content
  if (e.altKey && e.key === 'm') {
    e.preventDefault();
    document.getElementById('main-content').focus();
  }
  
  // Alt + N: Skip to navigation
  if (e.altKey && e.key === 'n') {
    e.preventDefault();
    document.querySelector('nav').focus();
  }
});
```

## 🎯 ARIA Implementation

### ARIA Labels
```html
<!-- Descriptive labels -->
<button aria-label="Close dialog">
  <span aria-hidden="true">×</span>
</button>

<!-- Form labels -->
<label for="email">Email Address</label>
<input type="email" id="email" aria-describedby="email-help">
<div id="email-help">We'll never share your email</div>
```

### ARIA States
```html
<!-- Dynamic states -->
<button aria-expanded="false" aria-controls="menu">
  Menu
</button>
<ul id="menu" aria-hidden="true">
  <li><a href="#home">Home</a></li>
  <li><a href="#about">About</a></li>
</ul>
```

### ARIA Regions
```html
<!-- Landmark regions -->
<header role="banner">
  <nav role="navigation" aria-label="Main navigation">
    <!-- Navigation content -->
  </nav>
</header>

<main role="main" id="main-content">
  <!-- Main content -->
</main>

<aside role="complementary" aria-label="Related information">
  <!-- Sidebar content -->
</aside>

<footer role="contentinfo">
  <!-- Footer content -->
</footer>
```

## 📱 Mobile Accessibility

### Touch Targets
```css
/* Minimum touch target size */
.touch-target {
  min-height: 44px;
  min-width: 44px;
  padding: 12px;
}

/* Touch-friendly buttons */
.btn-mobile {
  min-height: 48px;
  min-width: 48px;
  touch-action: manipulation;
}
```

### Gesture Support
```javascript
// Support both touch and keyboard
const handleInteraction = (event) => {
  if (event.type === 'click' || event.type === 'keydown') {
    // Handle interaction
  }
};

// Add event listeners
element.addEventListener('click', handleInteraction);
element.addEventListener('keydown', handleInteraction);
```

### Orientation Support
```css
/* Support both orientations */
@media screen and (orientation: landscape) {
  .mobile-layout {
    flex-direction: row;
  }
}

@media screen and (orientation: portrait) {
  .mobile-layout {
    flex-direction: column;
  }
}
```

## 🎵 Audio & Video

### Video Accessibility
```html
<!-- Accessible video player -->
<video controls>
  <source src="video.mp4" type="video/mp4">
  <track kind="captions" src="captions.vtt" srclang="en" label="English">
  <track kind="subtitles" src="subtitles.vtt" srclang="en" label="English">
  <p>Your browser doesn't support HTML5 video. 
     <a href="video.mp4">Download the video</a> instead.</p>
</video>
```

### Audio Accessibility
```html
<!-- Accessible audio player -->
<audio controls>
  <source src="audio.mp3" type="audio/mpeg">
  <source src="audio.ogg" type="audio/ogg">
  <p>Your browser doesn't support HTML5 audio. 
     <a href="audio.mp3">Download the audio</a> instead.</p>
</audio>
```

### Caption Styling
```css
/* Custom caption styling */
video::cue {
  background-color: rgba(0, 0, 0, 0.8);
  color: white;
  font-size: 16px;
  line-height: 1.4;
}
```

## 📝 Form Accessibility

### Form Labels
```html
<!-- Proper form labeling -->
<form>
  <div class="form-group">
    <label for="username">Username</label>
    <input type="text" id="username" name="username" required>
  </div>
  
  <div class="form-group">
    <label for="password">Password</label>
    <input type="password" id="password" name="password" required>
  </div>
  
  <button type="submit">Sign In</button>
</form>
```

### Error Handling
```html
<!-- Accessible error messages -->
<div class="form-group">
  <label for="email">Email</label>
  <input type="email" id="email" name="email" aria-describedby="email-error">
  <div id="email-error" role="alert" aria-live="polite">
    Please enter a valid email address
  </div>
</div>
```

### Form Validation
```javascript
// Accessible form validation
const validateForm = (form) => {
  const errors = [];
  
  // Validate required fields
  const requiredFields = form.querySelectorAll('[required]');
  requiredFields.forEach(field => {
    if (!field.value.trim()) {
      errors.push(`${field.labels[0].textContent} is required`);
    }
  });
  
  // Display errors
  if (errors.length > 0) {
    const errorContainer = form.querySelector('.error-messages');
    errorContainer.innerHTML = errors.map(error => 
      `<div role="alert">${error}</div>`
    ).join('');
  }
};
```

## 🔍 Testing & Validation

### Automated Testing
```bash
# Run accessibility tests
npm run test:a11y

# Lighthouse accessibility audit
npm run lighthouse:a11y

# axe-core testing
npm run axe:test
```

### Manual Testing
- **Screen Reader**: NVDA, JAWS, VoiceOver
- **Keyboard Only**: Tab navigation
- **High Contrast**: Windows High Contrast Mode
- **Zoom**: 200% zoom testing
- **Voice Control**: Dragon NaturallySpeaking

### Testing Tools
- **axe DevTools**: Browser extension
- **WAVE**: Web accessibility evaluator
- **Lighthouse**: Accessibility audit
- **Color Contrast Analyzer**: Color testing
- **Screen Reader**: Real-world testing

## 📊 Accessibility Metrics

### Key Metrics
- **WCAG Compliance**: Level AA
- **Color Contrast**: ≥ 4.5:1
- **Keyboard Navigation**: 100% functional
- **Screen Reader**: Fully compatible
- **Touch Targets**: ≥ 44px
- **Text Size**: Resizable to 200%

### Testing Checklist
- [ ] All images have alt text
- [ ] All links have descriptive text
- [ ] All forms have labels
- [ ] All buttons have accessible names
- [ ] All content is keyboard accessible
- [ ] All content is screen reader accessible
- [ ] All content has sufficient color contrast
- [ ] All content is resizable
- [ ] All content works without JavaScript
- [ ] All content works without CSS

## 🛠️ Implementation Tools

### Development Tools
- **axe-core**: Automated testing
- **eslint-plugin-jsx-a11y**: JSX accessibility
- **stylelint-a11y**: CSS accessibility
- **Lighthouse CI**: Continuous testing

### Browser Extensions
- **axe DevTools**: Chrome/Firefox
- **WAVE**: Web accessibility evaluator
- **Color Contrast Analyzer**: Color testing
- **Accessibility Insights**: Microsoft

### Screen Readers
- **NVDA**: Windows (free)
- **JAWS**: Windows (commercial)
- **VoiceOver**: macOS/iOS (built-in)
- **TalkBack**: Android (built-in)

## 📚 Resources

### Documentation
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM Resources](https://webaim.org/)
- [A11y Project](https://www.a11yproject.com/)

### Tools
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [WAVE](https://wave.webaim.org/)
- [Color Contrast Analyzer](https://www.tpgi.com/color-contrast-checker/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)

### Testing
- [axe-core](https://github.com/dequelabs/axe-core)
- [Pa11y](https://pa11y.org/)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)
- [Accessibility Insights](https://accessibilityinsights.io/)

---

<div align="center">
  <p>♿ Accessibility is a right, not a privilege</p>
  <p>Building inclusive digital experiences</p>
</div>
