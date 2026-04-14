<<<<<<< HEAD
# Delicious Bites - Premium Restaurant Website

A modern, professional, and fully responsive restaurant website built with HTML, CSS, and JavaScript. Perfect for showcasing a premium dining establishment.

## 🎯 Features

### Core Features
- **Sticky Navigation Bar** - Smooth navigation with mobile hamburger menu
- **Hero Section** - Eye-catching landing area with CTA buttons
- **Menu Section** - Category-filtered menu with food images and pricing
- **About Section** - Restaurant description with key features
- **Gallery Section** - Image grid with hover zoom effects
- **Contact Section** - Phone, WhatsApp, address, and hours
- **Social Links** - Footer with social media integration

### Technical Features
- **Fully Responsive** - Mobile, tablet, and desktop optimized
- **Dark Theme** - Premium black with gold accents
- **Smooth Animations** - Scroll reveals, hover effects, transitions
- **Clean Code** - Well-structured, maintainable HTML/CSS/JavaScript
- **No Backend Required** - Pure frontend implementation
- **Flexbox/Grid Layout** - Modern CSS layout techniques
- **Accessibility** - Semantic HTML, proper semantic links

## 📁 File Structure

```
Restaurant/
├── index.html      # Main HTML file with all sections
├── styles.css      # Complete styling with animations
├── script.js       # Interactive functionality
└── README.md       # This file
```

## 🎨 Design Specifications

### Color Scheme
- **Primary Background**: `#1a1a1a` (Dark black)
- **Secondary Background**: `#2d2d2d` (Dark gray)
- **Accent Color**: `#d4af37` (Gold)
- **Hover Color**: `#c9a227` (Dark gold)
- **Text Light**: `#e0e0e0` (Light gray)
- **Text Dark**: `#ffffff` (White)

### Typography
- **Font Family**: Segoe UI, Tahoma, Geneva, Verdana
- **Hero Title**: 5rem (responsive)
- **Section Headers**: 2-3rem
- **Body Text**: 1rem to 1.1rem
- **Perfect line-height**: 1.6

## 🚀 Getting Started

### Quick Start
1. Open `index.html` in a web browser
2. No installation or dependencies required
3. All assets load from CDN

### File Customization

#### Restaurant Details
Edit these in `index.html`:
- Restaurant name: Change "Delicious Bites" everywhere
- Phone number: Update `+1234567890`
- Address: Update location in Google Maps link
- Opening hours: Update times in contact section

#### Contact Information
```html
<!-- Update phone -->
<a href="tel:+1234567890">+1 (234) 567-890</a>

<!-- Update WhatsApp -->
<a href="https://wa.me/1234567890">Message us on WhatsApp</a>

<!-- Update address with Google Maps link -->
<a href="https://maps.google.com/?q=123+Gourmet+Street,+Food+City">
    123 Gourmet Street, Food City
</a>
```

#### Menu Items
Each menu item follows this structure:
```html
<div class="menu-item" data-category="starters">
    <div class="menu-image">
        <img src="image-url" alt="Item name">
    </div>
    <div class="menu-info">
        <h3>Item Name</h3>
        <p>Item description</p>
        <div class="menu-footer">
            <span class="price">$XX.XX</span>
            <button class="add-btn"><i class="fas fa-plus"></i></button>
        </div>
    </div>
</div>
```

**Categories available**: `starters`, `main`, `desserts`, `beverages`, `all`

#### Colors (in `styles.css`)
```css
:root {
    --primary-color: #1a1a1a;      /* Background */
    --accent-color: #d4af37;        /* Gold */
    --text-light: #e0e0e0;          /* Light text */
}
```

## 📱 Responsive Breakpoints

- **Mobile**: Below 480px
- **Tablet**: 481px - 768px
- **Desktop**: 769px and above

## ✨ Functionality

### Mobile Menu
- Hamburger icon appears on screens smaller than 768px
- Click to open/close navigation
- Auto-closes when clicking a link
- Auto-closes when pressing ESC

### Menu Filtering
- Click category buttons to filter items
- Smooth animations on filter
- "All" shows all menu items

### Add to Cart
- Click "+" button to add item to cart
- Visual feedback with checkmark animation
- Toast notification shows item name

### Smooth Scrolling
- All navigation links scroll smoothly
- Active link highlighting based on scroll position
- Click any section link to scroll there

### Scroll Reveal
- Elements fade in as you scroll
- Smooth entrance animations
- Works on menu items, gallery, and contact cards

## 🔗 External Resources

- **Font Icons**: Font Awesome 6.4.0 (CDN)
- **Food Images**: Unsplash (high-quality food photos)
- **Maps Integration**: Google Maps links (just update URLs)

## 🎯 Conversion Optimization

### Call-to-Action
- Two prominent CTA buttons in hero section
- Click-to-call button (`tel:` link)
- WhatsApp direct messaging (using `wa.me` link)
- Easy phone number access throughout

### Trust Building
- Professional design and layout
- High-quality images
- Clear opening hours
- Multiple contact options
- Social media integration

### User Experience
- Fast loading (no backend)
- Smooth animations
- Mobile-optimized
- Clear navigation
- Easy to find information

## 📊 Analytics Integration

To add Google Analytics, add this before `</body>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🔐 Security & Best Practices

- No sensitive data stored client-side
- External links use `target="_blank" rel="noopener noreferrer"`
- Semantic HTML for accessibility
- Clean code with no vulnerabilities
- HTTPS recommended for production

## 🎬 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Chrome/Safari

## 📝 Customization Guide

### Adding New Menu Items
1. Add category-btn in menu-categories if new category
2. Add menu-item div with correct data-category
3. Fill in image, name, description, and price
4. Add-button auto-functions

### Changing Color Scheme
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #1a1a1a;      /* Main background */
    --secondary-color: #2d2d2d;    /* Secondary background */
    --accent-color: #d4af37;       /* Primary accent */
    --hover-color: #c9a227;        /* Hover state */
    --text-light: #e0e0e0;         /* Light text */
    --text-dark: #ffffff;          /* Dark text areas */
}
```

### Adding Social Media Links
Update footer section:
```html
<div class="social-links">
    <a href="https://facebook.com/yourpage" aria-label="Facebook">
        <i class="fab fa-facebook-f"></i>
    </a>
    <!-- Add more social icons -->
</div>
```

## 🚀 Deployment

### Easy Hosting Options
1. **GitHub Pages** - Free, automatic deployment
2. **Netlify** - Drag & drop deployment
3. **Vercel** - Zero-config deployment
4. **Traditional Web Hosting** - FTP upload

### Steps for GitHub Pages
1. Create GitHub repository
2. Upload HTML, CSS, JS files
3. Enable GitHub Pages in settings
4. Your site goes live instantly

## 📞 Support & Customization

This website is production-ready and designed for:
- Independent restaurants
- Fine dining establishments
- Casual dining concepts
- Food delivery businesses
- Restaurant marketing

## 📄 License

Free to use and modify for your restaurant business.

## 🎓 Learning Resources

- **HTML**: Semantic structure and accessibility
- **CSS**: Flexbox, Grid, animations, responsive design
- **JavaScript**: DOM manipulation, event handling, smooth scrolling
- **Design**: Dark theme, premium aesthetics, visual hierarchy

---

**Created**: 2024
**Version**: 1.0
**Status**: Production Ready ✓

For the best experience, test on multiple devices before launch!
=======
# Restaurant Website

A modern and responsive restaurant website built using HTML, CSS, and JavaScript.

## Features
- Clean and modern UI
- Mobile responsive design
- Menu section with items and prices
- WhatsApp and Call integration

## Live Demo
https://yourproject.vercel.app

## Tech Stack
- HTML
- CSS
- JavaScript
>>>>>>> eb59ed7ccc5e0c880d34bff6f56e773b59afe495
