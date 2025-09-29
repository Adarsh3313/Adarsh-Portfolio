# Adarsh Reddy - Data Science Portfolio

A modern, responsive portfolio website showcasing data science projects, skills, and experience.

## 🚀 Deployment Options

### Option 1: Netlify (Recommended - Easiest)

1. **Create a Netlify account**
   - Go to [netlify.com](https://netlify.com)
   - Sign up with GitHub, GitLab, or email

2. **Deploy via Drag & Drop**
   - Log into Netlify
   - Drag and drop your entire project folder onto the deploy area
   - Your site will be live in seconds!

3. **Deploy via Git (Recommended)**
   - Push your code to GitHub (see GitHub Pages section below)
   - In Netlify, click "New site from Git"
   - Connect your GitHub repository
   - Deploy settings: Build command: (leave empty), Publish directory: (leave empty)
   - Click "Deploy site"

4. **Custom Domain (Optional)**
   - In Netlify dashboard, go to Site settings > Domain management
   - Add your custom domain
   - Update DNS records as instructed

### Option 2: GitHub Pages

1. **Create GitHub Repository**
   ```bash
   # Initialize git repository
   git init
   git add .
   git commit -m "Initial portfolio commit"
   
   # Create repository on GitHub, then:
   git remote add origin https://github.com/Adarsh3313/portfolio.git
   git branch -M main
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click "Settings" tab
   - Scroll to "Pages" section
   - Source: Deploy from a branch
   - Branch: main
   - Folder: / (root)
   - Click "Save"

3. **Access Your Site**
   - Your site will be available at: `https://adarsh3313.github.io/portfolio`

### Option 3: Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   # In your project directory
   vercel
   
   # Follow the prompts
   # Your site will be deployed instantly
   ```

3. **Alternative: Deploy via Vercel Dashboard**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub
   - Import your repository
   - Deploy automatically

### Option 4: Firebase Hosting

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Initialize Firebase**
   ```bash
   firebase login
   firebase init hosting
   # Select your project directory
   # Configure as single-page app: No
   # Set public directory: . (current directory)
   ```

3. **Deploy**
   ```bash
   firebase deploy
   ```

## 📁 Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # JavaScript functionality
├── projects.json       # Project data
├── favicon.svg         # Site icon
├── assets/             # Images and media
│   ├── Adarsh profile.png
│   ├── Resume.png
│   ├── Medical.png
│   ├── End.png
│   ├── Customer.png
│   └── ...
└── README.md           # This file
```

## 🛠️ Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/Adarsh3313/portfolio.git
   cd portfolio
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (if you have live-server installed)
   npx live-server
   ```

## ✨ Features

- **Responsive Design**: Works on all devices
- **Modern UI**: Glassmorphism effects and smooth animations
- **Dark/Light Theme**: Automatic theme switching
- **Project Showcase**: Dynamic project filtering
- **Contact Form**: Functional contact form
- **SEO Optimized**: Meta tags and structured data
- **Fast Loading**: Optimized assets and code

## 🔧 Customization

1. **Update Personal Information**
   - Edit `index.html` for personal details
   - Update `projects.json` for project information
   - Replace images in `assets/` folder

2. **Styling**
   - Modify `styles.css` for custom colors and layouts
   - Update CSS variables in `:root` for theme colors

3. **Functionality**
   - Edit `script.js` for custom interactions
   - Add new project categories in the filter system

## 📱 Mobile Optimization

The portfolio is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🔗 Links

- **Live Demo**: [Your deployed URL]
- **GitHub**: [Your GitHub repository]
- **LinkedIn**: [Your LinkedIn profile]

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ by Adarsh Reddy**
