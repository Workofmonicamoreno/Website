# Dr. Monica Moreno — IELTS & OET Expert Educator

Premium, production-level website for Dr. Monica Moreno, Doctor of Philosophy and globally recognized IELTS & OET preparation expert based in the UAE.

## Tech Stack

- **Zero dependencies** — Pure HTML5 + CSS3 + Vanilla JavaScript
- **Fonts:** DM Serif Display + Plus Jakarta Sans + Cormorant (Google Fonts)
- **Design:** Luxury-academic system (Navy + Antique Gold + Warm Ivory)
- **No build step required** — deploy anywhere

## Features

### Design & UX
- Animated preloader with gold branding
- Custom animated cursor (desktop)
- Canvas particle system with connection lines
- Parallax background shapes
- Magnetic button hover effects
- Glassmorphism navigation bar
- Marquee scrolling banner
- Smooth scroll-triggered animations
- Responsive mobile-first design

### Sections
1. **Hero** — Particle background, floating achievement cards, trust bar, stats
2. **About** — Credentials, experience badge, teaching philosophy
3. **Services** — 6 program cards (IELTS Academic/General, OET, Group, Online, Crash Course)
4. **Testimonials** — Auto-rotating carousel with touch swipe, 7 real student stories
5. **Gallery** — Filterable grid with lightbox (keyboard nav)
6. **IELTS Tips** — Blog-style article cards
7. **Booking** — Full form that sends to WhatsApp with pre-filled details
8. **Student Portal** — Coming soon teaser with animated mockup
9. **FAQ** — Accordion with smooth animation
10. **Contact** — WhatsApp, Email, Location cards
11. **Footer** — 4-column links, branding

### Conversion Features
- Floating WhatsApp button with label
- All forms redirect to WhatsApp with pre-filled messages
- Multiple CTA buttons throughout
- Trust signals (stats, testimonials, credentials)
- Back-to-top button

## Folder Structure

```
dr-monica-moreno/
├── index.html
├── css/style.css
├── js/main.js
├── favicon.svg
├── README.md
├── images/
│   ├── hero/          ← Hero photos
│   ├── about/         ← About section photos
│   ├── gallery/       ← Gallery (classroom, events, achievements)
│   └── testimonials/  ← Student screenshot reviews
└── videos/            ← Video thumbnails or files
```

## Deployment

### GitHub Pages
1. Create repository → upload all files
2. Settings → Pages → Deploy from **main** branch, **/ (root)**
3. Live at `https://yourusername.github.io/dr-monica-moreno/`

### Vercel
1. Push to GitHub
2. Import at vercel.com → Framework: **Other** → Deploy

### Netlify
1. Drag & drop the folder at netlify.com/drop

## Replacing Placeholders

### Hero Photo
```html
<!-- Inside .hero__image-frame, replace the placeholder div with: -->
<img src="images/hero/dr-monica.jpg" alt="Dr. Monica Moreno" loading="eager">
```

### About Photo
```html
<!-- Inside .about__image, replace placeholder with: -->
<img src="images/about/dr-monica-about.jpg" alt="Dr. Monica" loading="lazy">
```

### Gallery Photos
```html
<!-- Replace each .gallery__ph div with: -->
<img src="images/gallery/photo-1.jpg" alt="Description" loading="lazy">
```

### Video Thumbnails → YouTube Embeds
```html
<!-- Replace .blog-card__ph with: -->
<iframe src="https://www.youtube.com/embed/VIDEO_ID"
  frameborder="0" allowfullscreen
  style="width:100%;height:100%"></iframe>
```

### Adding More Testimonials
Copy a `.testi` block inside `#testiTrack`.

### Adding More Gallery Items
```html
<div class="gallery__item" data-category="classroom">
  <img src="images/gallery/new.jpg" alt="Description" loading="lazy">
</div>
```

## Contact
- **WhatsApp:** +971 54 422 8631
- **Email:** monicamoreno0008@gmail.com
- **Location:** United Arab Emirates

## License
All rights reserved. Dr. Monica Moreno.
