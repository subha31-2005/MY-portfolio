# Subhamoy Das Malakar - Portfolio Website

A modern, animated portfolio website built with React and Tailwind CSS, featuring smooth animations, responsive design, and an overlay navigation menu.

## Features

- 🎨 **Modern Design**: Beautiful gradient backgrounds and glass-morphism effects
- 📱 **Responsive**: Fully responsive design that works on all devices
- ⚡ **Animated**: Smooth animations using Framer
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
2. install dependencies:

npm install
Install dependencies:

npm install


Start the development server:

npm start


Open http://localhost:3000
 to view it in the browser.

Building for Production
npm run build


This builds the app for production to the build folder.

Customization
Personal Information

Profile Information: Update personal details in the following files:

src/components/Hero.js

src/pages/About.js

src/pages/Contact.js

Social Media Links: Update URLs in:

src/pages/Home.js

src/pages/Contact.js

src/components/OverlayMenu.js

CV File: Replace src/assets/cv/subhamoy-das-malakar-cv.pdf

Profile Image: Add your profile image to src/assets/images/

Projects

Update the array in src/pages/Projects.js:

const projects = [
  {
    id: 1,
    title: 'Your Project Title',
    description: 'Project description...',
    image: '/path/to/project/image',
    category: 'web',
    tech: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/yourusername/project',
    live: 'https://yourproject.com',
    featured: true
  },
];

Styling

The project uses Tailwind CSS with custom configurations in tailwind.config.js.
You can modify color schemes, animations, and fonts there.

File Structure
src/
├── components/
├── pages/
├── styles/
├── assets/
├── App.js
└── index.js

Deployment
Netlify
npm run build


Then deploy the build folder to Netlify.
Add _redirects file:

/* /index.html 200

Vercel

Connect your GitHub repo to Vercel

It auto-detects React

Deploy with one click

GitHub Pages
npm install --save-dev gh-pages


Add to package.json:

"predeploy": "npm run build",
"deploy": "gh-pages -d build"


Then run:

npm run deploy

Browser Support

Chrome (latest)

Firefox (latest)

Safari (latest)

Edge (latest)

License

This project is open source and available under the MIT License


Subhamoy Das Malakar



Made with ❤️ by Subhamoy Das Malakar


---



