# Game Show Workshop Landing Page

A high-impact, energetic landing page for a Game Show Workshop that combines modern tech event aesthetics with TV game show energy.

## Features

### Design Elements
- **Neon Accents**: Electric purple, blue, pink, yellow, and green neon colors with glowing effects
- **Bold Typography**: Bebas Neue for headlines, Inter for body text
- **Dynamic Layouts**: Responsive grid systems that adapt to all screen sizes
- **Animated Effects**: Floating background elements, pulsing buttons, buzzer animations, and spotlights

### Sections Included

1. **Hero Section**
   - Eye-catching headline with neon text effects
   - Countdown timer showing days, hours, minutes, seconds until workshop
   - Animated buzzer lights and stage effects
   - Primary CTA button with pulse animation

2. **What This Workshop Is About**
   - 4 feature cards highlighting creativity, team bonding, performance boost, and entertainment
   - Hover effects with gradient borders

3. **How It Works**
   - 4-step process cards with numbered steps
   - Clear progression from registration to winning rewards

4. **Who It's For**
   - 4 audience segments: Corporate Teams, Creative Professionals, Students, Startups
   - Visual icons and hover effects

5. **Why Attend (Benefits)**
   - 4 key benefits with checkmarks
   - Emphasizes confidence, communication, teamwork, and engagement

6. **What's Inside the Workshop**
   - 5 workshop components with badges
   - Live challenges, roleplay, trivia, game mechanics, leaderboards

7. **Testimonials**
   - 3 testimonials with 5-star ratings
   - Avatar icons and author credentials

8. **Pricing**
   - Clear $299 per person pricing
   - 8 included features
   - Group discount note

9. **Final CTA**
   - Bold call-to-action with animated background
   - Urgency messaging

## Technical Details

### Files
- `index.html` - Main HTML structure
- `styles.css` - Complete styling with animations and responsive design
- `script.js` - Interactive functionality including countdown timer

### JavaScript Features
- **Countdown Timer**: Automatically counts down to 7 days from page load
- **Scroll Animations**: Elements fade in as you scroll
- **Button Ripple Effects**: Click animations on CTA buttons
- **Parallax Scrolling**: Background elements move at different speeds
- **Buzzer Animation**: Sequential buzzer lighting effects
- **Dynamic Spotlights**: Moving spotlight effects on hero section

### Responsive Design
- Desktop: Full multi-column layouts
- Tablet (≤968px): Adjusted grid layouts, centered hero
- Mobile (≤600px): Single column layouts, optimized spacing

## How to Use

### Local Development
Simply open `index.html` in a web browser. No build process required.

### Customization

**Change Countdown Date:**
Edit `script.js` line 4-5 to set your desired date:
```javascript
countDownDate.setDate(countDownDate.getDate() + 7); // Change 7 to desired days
countDownDate.setHours(18, 0, 0, 0); // Change time as needed
```

**Change Colors:**
Edit CSS variables in `styles.css` lines 10-18:
```css
:root {
    --neon-purple: #b026ff;
    --neon-blue: #00d4ff;
    --neon-pink: #ff0080;
    /* etc... */
}
```

**Update Content:**
All text content is directly in `index.html` and can be easily modified.

**Connect Registration Button:**
Replace the mock `handleRegistration()` function in `script.js` line 82 with your actual registration logic (form submission, modal, or redirect).

## Browser Compatibility
- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Optimized and tested

## Performance
- No external dependencies except Google Fonts
- Lightweight animations using CSS
- Optimized for fast loading

## Credits
Built with pure HTML, CSS, and JavaScript - no frameworks required.