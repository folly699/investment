# 🏛️ Nova Realty - Premium Real Estate 3D Property Explorer

A futuristic, premium real estate platform featuring immersive 3D property exploration, AI-powered assistance, and luxury design.

## ✨ Features

### 🎯 Core Functionality
- **3D Property Explorer**: Interactive 360° virtual tours for all properties
- **AI Assistant**: Chat with Nova, your AI Property Guide for instant help
- **Advanced Filtering**: Filter by location, price range, and bedrooms
- **Property Details**: Comprehensive property information with galleries and maps
- **Agent Profiles**: Connect with expert real estate agents
- **Booking System**: Schedule property viewings seamlessly

### 🎨 Design Highlights
- **Dark Luxury Theme**: Premium black, charcoal, and deep slate colors
- **Gold/Bronze Accents**: Elegant metallic highlights throughout
- **Glassmorphism**: Modern frosted glass effects on cards and components
- **Smooth Animations**: Micro-interactions and hover effects
- **Futuristic Typography**: Bold, clean sans-serif fonts
- **Responsive Design**: Mobile-first approach with full desktop support

## 📁 Project Structure

```
investment/
├── index.html          # Home page with hero, search, featured properties
├── explorer.html        # Property explorer with 360° viewer
├── agents.html          # Real estate agents listing page
├── contact.html         # Contact form page
├── styles.css           # Main stylesheet with dark luxury theme
├── script.js            # Main JavaScript (navigation, chatbot, filters)
├── explorer.js          # Property explorer functionality
├── agents.js            # Agents page functionality
├── data.js              # Property and agent data
└── README.md           # This file
```

## 🚀 Getting Started

1. **Clone or Download** the project files
2. **Open** `index.html` in a modern web browser
3. **Explore** the properties, interact with Nova AI, and browse the site

No build process or dependencies required! The site runs entirely on vanilla HTML, CSS, and JavaScript.

## 📱 Pages Overview

### 🏠 Home Page (`index.html`)
- Hero section with animated 3D cityscape background
- Search filters (location, price, bedrooms)
- Featured properties grid
- "Why Choose Us" features section
- Floating AI chatbot toggle

### 🔍 Property Explorer (`explorer.html`)
- Large 360° panorama viewer (demo mode)
- Property details sidebar (price, location, features)
- Image gallery
- Map integration placeholder
- Previous/Next navigation
- Booking modal
- "Ask AI" button for property-specific questions

### 👥 Agents Page (`agents.html`)
- Agent profile cards with stats
- WhatsApp and Email contact buttons
- Agent specialties and experience
- CTA to chat with AI assistant

### 📧 Contact Page (`contact.html`)
- Contact form (name, email, inquiry type, message)
- Contact information display
- Office hours and location
- AI assistant CTA

## 🤖 AI Assistant (Nova)

Nova is your AI Property Guide, available on every page via:
- Floating toggle button (bottom-right)
- "Talk to AI Agent" buttons throughout the site
- "Ask AI About This Property" on explorer page

**Capabilities:**
- Property recommendations
- Price range information
- Location details
- Booking assistance
- Agent connections
- General real estate guidance

## 🎨 Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --accent-gold: #d4af37;
    --accent-bronze: #cd7f32;
    --bg-primary: #0a0a0a;
    /* ... */
}
```

### Properties
Add/edit properties in `data.js`:
```javascript
const properties = [
    {
        id: 1,
        title: "Your Property",
        price: 1000000,
        // ... more fields
    }
];
```

### Agents
Add/edit agents in `data.js`:
```javascript
const agents = [
    {
        id: 1,
        name: "Agent Name",
        // ... more fields
    }
];
```

## 🔧 Integration Notes

### 360° Tours
Currently in demo mode. To integrate real 360° viewers:
1. Replace `loadPanoramaViewer()` in `explorer.js`
2. Use services like:
   - Momento360 embed
   - Matterport SDK
   - Custom Three.js implementation

### Maps
Map section is ready for integration:
- Google Maps API
- Mapbox
- OpenStreetMap

### Form Submission
Contact and booking forms are in demo mode. To enable:
1. Add backend endpoint
2. Update form submit handlers in `script.js` and `explorer.js`
3. Add email service integration

## 📱 Responsive Breakpoints

- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px
- **Mobile**: < 768px
- **Small Mobile**: < 480px

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 SEO Features

- Semantic HTML structure
- Meta descriptions with emojis
- Proper heading hierarchy
- Alt text for images
- Schema markup ready

## 🎯 Future Enhancements

- Real 360° panorama integration
- Google Maps integration
- Backend API for forms
- User authentication
- Saved favorites
- Property comparison
- Mortgage calculator
- Virtual staging

## 📄 License

This project is open source and available for personal and commercial use.

## 👨‍💻 Development

Built with:
- **HTML5**: Semantic markup
- **CSS3**: Modern features (Grid, Flexbox, Custom Properties, Animations)
- **Vanilla JavaScript**: No frameworks, pure JS
- **Google Fonts**: Inter & Space Grotesk

---

**Made with ✨ for premium real estate experiences**


