# Subhamoy Das Malakar - Portfolio Website

A modern, animated portfolio website built with React and Tailwind CSS, featuring smooth animations, responsive design, and an overlay navigation menu.

## Features

- 🎨 **Modern Design**: Beautiful gradient backgrounds and glass-morphism effects
- 📱 **Responsive**: Fully responsive design that works on all devices
- ⚡ **Animated**: Smooth animations using Framer Motion
- 🧭 **Navigation**: Overlay menu for mobile and desktop navigation
- 📄 **CV Download**: Direct download link for your CV
- 🔗 **Social Links**: Integration with LinkedIn, GitHub, Instagram, Twitter, Facebook, and Discord
- 📁 **Project Showcase**: Filterable project gallery with live demos and source code
- 📞 **Contact Form**: Working contact form with validation
- 🎯 **SEO Optimized**: Meta tags and structured data for better search visibility

## Pages

- **Home**: Hero section with animated elements and quick previews
- **About**: Detailed information about skills, experience, and journey
- **Services**: Comprehensive list of web development services
- **Projects**: Portfolio showcase with filtering and project details
- **Contact**: Contact form and social media links

## Technologies Used

- **React 18**: Modern React with hooks and functional components
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Framer Motion**: Animation library for smooth transitions
- **React Router**: Client-side routing
- **React Icons**: Icon library for consistent iconography

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd subhamoy-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.

## Customization

### Personal Information

1. **Profile Information**: Update personal details in the following files:
   - `src/components/Hero.js` - Main hero section
   - `src/pages/About.js` - About page content
   - `src/pages/Contact.js` - Contact information

2. **Social Media Links**: Update social media URLs in:
   - `src/pages/Home.js` - Fixed social links
   - `src/pages/Contact.js` - Contact page social links
   - `src/components/OverlayMenu.js` - Mobile menu social links

3. **CV File**: Replace `src/assets/cv/subhamoy-das-malakar-cv.pdf` with your actual CV

4. **Profile Image**: Add your profile image to `src/assets/images/` and update the image paths in the components

### Projects

Update the projects array in `src/pages/Projects.js` with your actual projects:

```javascript
const projects = [
  {
    id: 1,
    title: 'Your Project Title',
    description: 'Project description...',
    image: '/path/to/project/image',
    category: 'web', // web, mobile, ecommerce, dashboard
    tech: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/yourusername/project',
    live: 'https://yourproject.com',
    featured: true
  },
  // Add more projects...
];
```

### Services

Update the services in `src/pages/Services.js` to match your offerings.

### Styling

The project uses Tailwind CSS with custom configurations in `tailwind.config.js`. You can:

- Modify color schemes in the `theme.extend.colors` section
- Add custom animations in the `theme.extend.animation` section
- Update fonts in the `theme.extend.fontFamily` section

## File Structure

```
src/
├── components/          # Reusable React components
│   ├── Hero.js         # Hero section component
│   ├── LoadingScreen.js # Loading animation
│   ├── Navbar.js       # Navigation bar
│   ├── OverlayMenu.js  # Mobile overlay menu
│   └── ...             # Other components
├── pages/              # Page components
│   ├── Home.js         # Home page
│   ├── About.js        # About page
│   ├── Services.js     # Services page
│   ├── Projects.js     # Projects page
│   └── Contact.js      # Contact page
├── styles/             # CSS files
│   └── index.css       # Main stylesheet with Tailwind imports
├── assets/             # Static assets
│   ├── images/         # Image files
│   └── cv/             # CV/Resume files
├── App.js              # Main App component
└── index.js            # Entry point
```

## Deployment

### Netlify

1. Build the project: `npm run build`
2. Deploy the `build` folder to Netlify
3. Configure redirects for client-side routing in `public/_redirects`:

```
/*    /index.html   200
```

### Vercel

1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect it's a React app and configure the build settings
3. Deploy with one click

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```
3. Deploy: `npm run deploy`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

**Subhamoy Das Malakar**
- Email: subhamoy.das@email.com
- LinkedIn: [Your LinkedIn Profile]
- GitHub: [Your GitHub Profile]

---

Made with ❤️ by Subhamoy Das Malakar
