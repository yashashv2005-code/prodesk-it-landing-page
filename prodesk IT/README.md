# Prodesk IT Landing Page

A clean, modern landing page for a digital marketing and IT services company. Built with plain HTML, CSS, and JavaScript—no bloated frameworks, no npm hell, just code that works.

## What's Here

I built this to showcase a real-world landing page without overcomplicating things. It's responsive, has a dark/light theme toggle, and looks good on everything from mobile to desktop.

Core features:
- Sticky header with smooth nav
- Hamburger menu on mobile, horizontal nav on desktop
- Dark and light themes (choice persists)
- Services section laid out smart (1 col on phone, 3 on desktop)
- About section with key stats
- Social media links
- Some nice glassmorphism effects
- Proper accessibility setup

## Tech

- **HTML5** — semantic markup, no unnecessary divs
- **CSS3** — flexbox and grid, CSS variables for themes, media queries
- **JavaScript** — vanilla, no libraries

That's it. No webpack, no build step, no dependencies to break in six months.

## How It Looks

**Mobile:** Single column, collapsed nav with hamburger menu

**Tablet (768px+):** Nav shows up horizontally, better spacing

**Desktop (900px+):** Full layout with 3-column service grid

**Extra wide (1024+):** Everything gets more breathing room

## The Dark/Light Theme

Both themes use CSS custom properties so switching is instant and smooth. Your choice gets saved to localStorage, so it sticks around next time you visit.

```css
/* Dark (default) */
--accent: #8b5cf6
--text: #f8fafc

/* Light mode */
--accent: #7c3aed
--text: #0f172a
```

## Quick Start

Seriously simple:

1. Open `index.html` 
2. Done. It works.
3. Want to change colors? Edit `:root` in `style.css`
4. Want a different logo? Drop your image in as `logo.png`

## Browser Compatibility

Works on all modern browsers. Chrome, Firefox, Safari, Edge—all good.

If you're stuck on an old browser, the page still works but the blur effects will just be solid backgrounds. No crashes, everything's still usable.

## Tweaking It

**Colors:** Check out `:root` at the top of `style.css`. The purple accent color and text colors are all there.

**Spacing/Breakpoints:** Media queries are at the bottom. Currently using 768px, 900px, and 1024px breakpoints. Adjust to your needs.

**Logo:** Replace `logo.png`. The CSS already handles sizing and sizing it properly.

## What Makes This Fast

- One CSS file. No separate sheets.
- SVG icons are inline, not external files
- Images are optimized
- CSS animations, no JavaScript jank
- Minimal DOM manipulation

## What's Next

Some ideas if you want to expand:
- Contact form (backend optional)
- Blog/case studies section
- Team member bios
- Testimonials or reviews
- Email signup
- Maybe connect to a CMS later

## License

© 2026 Prodesk IT
