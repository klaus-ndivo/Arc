# Rabecca Mueni - Architect & Interior Designer Portfolio

A modern, responsive portfolio website built with React and Tailwind CSS for an architect and interior designer. Features a clean, elegant design with smooth animations and a comprehensive showcase of projects and services.

## 🎨 Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Dark/Light Mode**: Toggle between dark and light themes
- **Modern UI**: Clean, minimal design with elegant typography
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **Project Portfolio**: Filterable project gallery with detailed modal views
- **Contact Form**: Functional contact form with validation
- **Testimonials Carousel**: Client testimonials with auto-rotation
- **SEO Optimized**: Meta tags and structured content for search engines

## 🚀 Sections

1. **Hero Section**: Full-screen background with call-to-action buttons
2. **About**: Professional bio with statistics and contact information
3. **Portfolio**: Filterable project grid with lightbox modal
4. **Services**: Comprehensive service offerings with design process
5. **Testimonials**: Client reviews carousel with ratings
6. **Contact**: Contact form and social media links
7. **Footer**: Links, social media, and copyright information

## 🛠️ Technologies Used

- **React 18**: Modern React with hooks and functional components
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Framer Motion**: Animation library for smooth transitions
- **React Icons**: Icon library for consistent iconography
- **React Intersection Observer**: For scroll-triggered animations

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd architect-portfolio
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

## 🎯 Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.js       # Navigation and dark mode toggle
│   ├── Hero.js         # Hero section with background
│   ├── About.js        # About section with bio
│   ├── Portfolio.js    # Project gallery with filters
│   ├── ProjectModal.js # Project detail modal
│   ├── Services.js     # Services and process
│   ├── Testimonials.js # Client testimonials carousel
│   ├── Contact.js      # Contact form and info
│   └── Footer.js       # Footer with links
├── data/
│   └── projects.js     # Project data and categories
├── App.js              # Main app component
├── index.js            # React entry point
└── index.css           # Global styles and Tailwind imports
```

## 🎨 Customization

### Colors and Typography
The design uses a custom color palette and typography defined in `tailwind.config.js`:
- **Primary Colors**: Slate-based color scheme
- **Accent Colors**: Yellow/gold accent colors
- **Fonts**: Playfair Display (headings) and Inter (body text)

### Content
- Update project data in `src/data/projects.js`
- Modify testimonials in `src/components/Testimonials.js`
- Update contact information in `src/components/Contact.js`
- Replace images with your own project photos

### Styling
- Custom CSS classes are defined in `src/index.css`
- Component-specific styles use Tailwind utility classes
- Dark mode styles are automatically applied

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🌙 Dark Mode

The website includes a dark/light mode toggle that:
- Persists user preference in localStorage
- Respects system preference by default
- Smoothly transitions between themes
- Updates all components and colors

## 📸 Image Optimization

- Uses high-quality Unsplash images for placeholders
- Responsive image loading
- Optimized for web performance
- Lazy loading for better performance

## 🔧 Performance Features

- Lazy loading of components
- Optimized animations
- Efficient re-renders
- Minimal bundle size
- SEO-friendly structure

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support or questions, please contact:
- Email: sarah@chenarchitect.com
- Phone: +1 (415) 555-0123

---

Built with ❤️ using React and Tailwind CSS 