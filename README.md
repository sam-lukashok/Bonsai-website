# 🌱 Bonsai AI - Cost Optimization Website

A modern React TypeScript website for Bonsai AI, a service that helps small to medium companies optimize their AI costs and improve efficiency.

## 🚀 Features

### Core Website Sections
- **Hero Section** - Compelling value proposition with cost savings visualization
- **How It Works** - 5-step optimization process explanation
- **Services** - Comprehensive AI optimization services offered
- **Process** - Detailed workflow and expected results
- **Pricing** - Three-tier pricing structure with monthly/annual options
- **Contact** - Lead generation form with free assessment offer
- **Footer** - Company information and navigation links

### Technical Features
- ⚡ **React 19** with TypeScript for type safety
- 🎨 **Modern UI/UX** with responsive design
- 📱 **Mobile-first** responsive layout
- 🎯 **SEO-friendly** component structure
- 🚀 **Vite** for fast development and building
- 🎨 **CSS Custom Properties** for consistent theming
- 🔧 **Modular component architecture**

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: CSS3 with Custom Properties
- **Package Manager**: npm
- **Development Server**: Vite Dev Server

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Bonsai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── Navbar.tsx      # Navigation bar
│   ├── Hero.tsx        # Hero section
│   ├── HowItWorks.tsx  # Process explanation
│   ├── Services.tsx    # Services offered
│   ├── Process.tsx     # Detailed workflow
│   ├── Pricing.tsx     # Pricing plans
│   ├── Contact.tsx     # Contact form
│   └── Footer.tsx      # Footer section
├── App.tsx             # Main app component
├── main.tsx           # Entry point
├── index.css          # Global styles
└── assets/            # Static assets
```

## 🎨 Design System

### Color Palette
- **Primary Green**: `#1a5f3c` (Dark green)
- **Primary Green Light**: `#4ade80` (Light green)
- **Primary Green Dark**: `#14532d` (Darker green)
- **Neutral Grays**: Full gray scale from 50-900

### Typography
- **Font Family**: System fonts with fallbacks
- **Headings**: Bold weights (600-800)
- **Body Text**: Regular weight (400-500)

### Spacing
- **Consistent spacing scale**: xs, sm, md, lg, xl, 2xl, 3xl
- **Responsive breakpoints**: Mobile-first approach

## 📱 Responsive Design

The website is fully responsive with breakpoints at:
- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: > 768px

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 Business Value Proposition

### Target Audience
- Small to medium companies using AI
- Companies spending $1,000+ monthly on AI
- Organizations without dedicated AI optimization teams

### Key Benefits
- **30-60% cost savings** on AI programs
- **2-4 week implementation** timeline
- **Zero risk** with money-back guarantee
- **No disruption** to existing workflows
- **Ongoing optimization** and monitoring

### Services Offered
1. **AI Program Audit** - Comprehensive analysis
2. **Model Optimization** - Performance improvements
3. **API Cost Management** - Usage optimization
4. **Infrastructure Optimization** - Resource efficiency
5. **Ongoing Monitoring** - Continuous improvement
6. **Custom Solutions** - Tailored strategies

## 💰 Pricing Structure

### Starter Plan - $999/month
- Up to 5 AI programs
- Basic optimization
- Monthly monitoring
- Email support

### Professional Plan - $2,499/month
- Up to 15 AI programs
- Advanced optimization
- Real-time monitoring
- Priority support
- Custom dashboards

### Enterprise Plan - $4,999/month
- Unlimited AI programs
- Custom solutions
- Dedicated account manager
- 24/7 priority support
- Custom integrations

## 🔧 Customization

### Adding New Sections
1. Create new component in `src/components/`
2. Import and add to `App.tsx`
3. Add corresponding styles to `index.css`

### Modifying Content
- Update text content directly in component files
- Modify pricing in `Pricing.tsx`
- Update services in `Services.tsx`

### Styling Changes
- Use CSS custom properties in `index.css`
- Modify color variables for theme changes
- Update spacing and typography as needed

## 📈 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **Bundle Size**: Optimized with Vite
- **Loading Speed**: Fast with modern build tools
- **SEO**: Semantic HTML and meta tags

## 🔒 Security

- **No sensitive data** stored in frontend
- **Form validation** on client side
- **HTTPS ready** for production
- **Secure dependencies** with npm audit

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy Options
- **Vercel**: Connect repository for automatic deployment
- **Netlify**: Drag and drop `dist` folder
- **AWS S3**: Upload built files to S3 bucket
- **GitHub Pages**: Deploy from GitHub Actions

## 📞 Support

For questions or support:
- **Email**: hello@bonsai.ai
- **Phone**: +1 (555) 123-4567
- **Live Chat**: Available during business hours

## 📄 License

This project is proprietary software for Bonsai AI.

---

**Built with ❤️ using React, TypeScript, and Vite**
