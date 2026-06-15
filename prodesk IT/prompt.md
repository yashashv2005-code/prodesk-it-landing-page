# Prodesk IT — Development Prompts

Complex prompts for extending and enhancing the landing page. Use these as templates or starting points for AI-assisted development.

## 1. Add a Contact Form with Validation

Create a new contact section that includes:
- A responsive form with fields: Name (required), Email (required, with validation), Phone (optional), Service Type (dropdown with options: SEO, Web Dev, Digital Marketing), Message (textarea, min 20 chars), and a submit button
- Client-side validation using vanilla JavaScript that shows inline error messages without form submission
- Form state management to prevent duplicate submissions (disable button on submit, show loading state)
- Success message that appears for 3 seconds then hides
- All form styling should match the existing design system using CSS variables (dark/light theme compatible)
- Form data should be logged to console (in production, would POST to backend endpoint)
- Ensure proper accessibility: ARIA labels, semantic HTML, keyboard navigation support

## 2. Implement Blog/Case Studies Grid Section

Add a new section between Services and About that displays:
- A 2-column grid on tablet (768px+) that becomes 3 columns on desktop (900px+), single column on mobile
- Each card should contain: featured image, category tag, title, 150-char excerpt, and read time (calculated from word count)
- Hover effect that scales the image slightly and changes card border color to accent
- Lazy loading for images using native loading="lazy" attribute
- Mock data array in JavaScript with 6 blog posts; dynamically render cards using DOM manipulation
- Filter buttons above the grid (All, Case Studies, Blog) that filter cards without page reload
- Maintain theme consistency with existing cards (glassmorphism, rounded corners, smooth transitions)

## 3. Add Animated Counter Section in About

Transform the about section stats to:
- Count up from 0 to final number when the section comes into view (using Intersection Observer API)
- Each stat counter should animate over 2 seconds with easing
- Display a "+" prefix for campaign numbers and "%" for retention
- Add animation trigger only once per page load
- Maintain smooth 60fps performance without jank
- Ensure counters still display correctly in both dark and light themes
- Make it accessible by not relying solely on animation for information

## 4. Build a Testimonials Carousel

Create a new testimonials section with:
- Auto-rotating carousel showing one testimonial at a time (rotates every 5 seconds)
- Manual navigation with previous/next buttons
- Dot indicators showing which testimonial is active (clickable to jump to specific testimonial)
- Smooth fade transition between testimonials (0.4s animation)
- Each testimonial displays: client avatar (40x40px rounded), name, company, quote, and star rating (1-5 stars)
- Pause auto-rotation when user hovers over carousel or manually navigates
- Responsive: full width on mobile, contained width on desktop
- Mock data with 5 testimonials
- Keyboard accessible: arrow keys to navigate, enter to select dot

## 5. Add Dark Mode Media Query + Smart Theme Detection

Enhance the theme toggle to:
- Respect system preference on first visit (use prefers-color-scheme)
- Detect if user has set a system preference and auto-apply it on fresh browser/device
- Add option to "Follow System" (remove localStorage preference, always follow OS setting)
- Show visual indicator in theme toggle button for which mode is active
- Add smooth 0.3s transition when theme switches (cross-fade effect)
- Update favicon background color based on current theme
- Store theme preference with timestamp so old preferences can be invalidated
- Sync theme across multiple browser tabs using localStorage events

## 6. Performance Audit & Optimization

Audit and improve the page by:
- Measure and log Core Web Vitals (LCP, FID, CLS) using web-vitals API
- Optimize logo.webp image: ensure it's &lt;50KB, test srcset for different device sizes
- Convert gradient backgrounds to use will-change for smoother rendering
- Implement requestIdleCallback for non-critical animations
- Remove unused CSS by analyzing actual element usage on page
- Minify CSS and JavaScript (document process)
- Add critical CSS inlining strategy
- Create performance report in console showing metrics and optimization suggestions
- Test on 4G throttling and document load time improvements

## 7. Add Newsletter Signup with Email Validation

Create a compact email signup component:
- Input field with placeholder "Your email address"
- Subscribe button with loading state animation
- Email validation using regex and real-time feedback (as user types)
- Success state: show checkmark icon, change button text to "Subscribed", disable input for 2 seconds
- Error handling: show specific error messages (invalid format, already subscribed, etc.)
- Smooth slide-down animation when appearing on page load
- Track subscription state in localStorage to avoid re-showing for already subscribed users
- GDPR-compliant: add checkbox for consent with link to privacy policy
- Send to mock API endpoint and log response to console
