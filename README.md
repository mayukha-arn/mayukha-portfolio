# Mayukha's Tetris-Themed Portfolio 🎮

A modern, interactive personal portfolio website featuring a Tetris-inspired design theme with Spotify integration and a books tracking section.

## Features ✨

### 🎨 Tetris Theme
- **Animated Background**: Falling Tetris blocks with smooth animations and opacity transitions
- **Color Palette**: Uses authentic Tetris colors (cyan, blue, orange, yellow, green, red, purple)
- **Interactive Elements**: Buttons and sections with Tetris-inspired styling and hover effects
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### 🎵 Spotify Integration
- **Currently Playing**: Display your current track (requires setup)
- **Top Tracks**: Show your most-listened tracks
- **Mock Data**: Demo mode with sample tracks if Spotify isn't configured
- **Easy Setup**: Follow the [Spotify Setup Guide](./SPOTIFY_SETUP.md)

### 📚 Books Section
- **Currently Reading**: Track books in progress with completion percentage
- **Books Read**: Display completed books with ratings and read dates
- **Visual Cards**: Beautiful gradient backgrounds for each book
- **Responsive Grid**: Auto-adapts to different screen sizes

### 🌱 Interactive Garden
- **Bloom Animation**: Flowers bloom when you visit new sections
- **Visual Feedback**: Track your exploration with the growing garden

### 📱 Responsive Design
- Mobile-first approach
- Optimized layouts for all screen sizes
- Touch-friendly navigation

## Project Structure 📁

```
portfolio-work/
├── index.html          # Main HTML file
├── styles.css          # Tetris-themed styles and animations
├── script.js           # Interactive functionality and Spotify integration
├── SPOTIFY_SETUP.md    # Spotify configuration guide
├── README.md           # This file
└── .gitignore          # Git ignore file
```

## Getting Started 🚀

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/mayukha-arn/mayukha-portfolio.git
   cd mayukha-portfolio
   ```

2. **Start a local server**
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Python 2
   python -m SimpleHTTPServer 8000
   
   # Using Node.js http-server
   npx http-server
   ```

3. **Open in browser**
   - Visit `http://localhost:8000`
   - Use arrow keys to navigate between sections
   - Click the Spotify button to connect (optional)

### Customization

#### Update Personal Information
Edit `index.html`:
- Change name in `<h1>` tag
- Update headline and contact info
- Modify experience, education, and projects sections

#### Customize Books Section
Edit the books in `index.html`:
```html
<div class="book-card">
    <div class="book-cover" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
        <div class="book-title">Your Book Title</div>
        <div class="book-author">Author Name</div>
    </div>
    <div class="book-progress">
        <div class="progress-bar">
            <div class="progress-fill" style="width: 65%;"></div>
        </div>
        <span class="progress-text">65% Complete</span>
    </div>
</div>
```

#### Set Up Spotify Integration
Follow the [Spotify Setup Guide](./SPOTIFY_SETUP.md) to:
1. Create a Spotify Developer App
2. Get your Client ID
3. Update `script.js` with your Client ID

#### Modify Tetris Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --tetris-cyan: #00f0f1;
    --tetris-blue: #0051ba;
    --tetris-orange: #ff8800;
    --tetris-yellow: #ffff00;
    --tetris-green: #00aa00;
    --tetris-red: #ff0000;
    --tetris-purple: #cc00ff;
}
```

## Features Breakdown 🎯

### Navigation
- Tab-based navigation with smooth transitions
- Arrow key support for keyboard navigation
- Active state highlighting

### Sections

1. **About & Education**
   - Professional summary
   - Educational background
   - Academic achievements

2. **Experience**
   - Professional roles
   - Leadership positions
   - Key responsibilities and achievements

3. **Projects & Hackathons**
   - Project showcase
   - Hackathon wins
   - Technical stack details

4. **🎵 Spotify**
   - Currently playing track
   - Top tracks grid
   - Mock data for demo mode

5. **📚 Books**
   - Currently reading with progress bars
   - Books read with ratings
   - Completion dates

6. **Skills & Awards**
   - Technical skills by category
   - Tools and frameworks
   - Certifications and honors

## Browser Support 🌐

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance ⚡

- Lightweight CSS animations
- No external dependencies (except optional Spotify API)
- Lazy-loaded Tetris background
- Optimized for fast loading

## Deployment 🚀

### GitHub Pages

1. Push to your GitHub repository
2. Go to Settings → Pages
3. Select "Deploy from a branch"
4. Choose main/master branch
5. Your site will be live at `https://yourusername.github.io/mayukha-portfolio`

### Netlify

1. Connect your GitHub repository
2. Set build command: (leave empty - static site)
3. Set publish directory: `.` (root)
4. Deploy!

### Vercel

1. Import your GitHub repository
2. Keep default settings
3. Deploy!

## Customizing Tetris Animation 🎮

Adjust falling block speeds in `styles.css`:
```css
.block-i {
    animation-duration: 15s;  /* Change this value */
}
```

Adjust background opacity:
```css
.tetris-block {
    opacity: 0.08;  /* Change opacity (0-1) */
}
```

## Keyboard Shortcuts ⌨️

- `←` / `→` Arrow keys: Navigate between sections
- Smooth scroll: Click on any navigation button

## Contributing 🤝

Feel free to fork, modify, and customize this portfolio for your own use!

## License 📄

This project is open source and available for personal and commercial use.

## Troubleshooting 🔧

### Spotify not showing
- Check browser console for errors
- Ensure Client ID is set in `script.js`
- See [Spotify Setup Guide](./SPOTIFY_SETUP.md)

### Books section not displaying
- Check if book cards HTML is properly formatted
- Ensure CSS is loaded correctly
- Clear browser cache and reload

### Tetris blocks not animating
- Disable any performance-limiting browser extensions
- Check if animations are disabled in system settings
- Try a different browser

### Mobile layout issues
- Ensure viewport meta tag is in `<head>`
- Test on actual mobile device
- Check responsive breakpoints in CSS

## Resources 📚

- [Spotify Web API Documentation](https://developer.spotify.com/documentation/web-api)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)
- [Responsive Design](https://web.dev/responsive-web-design-basics/)

## Questions? 💬

Feel free to reach out or open an issue on GitHub!

---

**Made with ❤️ and Tetris blocks 🎮**
