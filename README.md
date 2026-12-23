# UpStartInterns Landing Page

A responsive one-page landing site that works perfectly on both mobile (375px) and desktop.

## Features

- **Mobile-first design**: Fully responsive with no horizontal scrolling at 375px
- **Real content**: Professional copy showcasing services, testimonials, and contact information
- **Optimized images**: Images that scale properly without overflowing
- **Mobile navigation**: Hamburger menu for small screens, horizontal navigation for desktop
- **Smooth transitions**: Interactive elements with hover effects

## How to Run

1. Open `index.html` in any modern web browser
2. No server setup required - just double-click the file or use: `npx serve` if you have Node.js installed

## Project Structure

```
├── index.html     # Main HTML page with semantic structure
├── styles.css     # Responsive CSS with mobile-first approach
└── script.js      # Mobile navigation toggle functionality
```

## Design Decisions

1. **Mobile-first approach**: Started with mobile styles, added desktop enhancements via media queries
2. **CSS Grid for layout**: Used grid for 2-column layouts on mobile (stacked), 2 columns on desktop
3. **Clamped typography**: `clamp()` function for fluid font sizes that adapt to screen width
4. **CSS Custom Properties**: Easy theming and consistent color palette
5. **Images**: Using Unsplash placeholders with `max-width: 100%` to prevent overflow

## Browser Compatibility

- Works in all modern browsers
- No external dependencies
- Pure HTML, CSS, and vanilla JavaScript

## Testing

The site has been designed to pass the 375px mobile width test:
- No horizontal scrollbars
- Content fits within viewport
- Images scale appropriately
- Navigation works on touch devices

## License

Free to use for learning and portfolio purposes.