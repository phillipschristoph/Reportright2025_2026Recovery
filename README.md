# ReportRight - Next.js Website

A modern, responsive website for ReportRight built with Next.js 15, React 19, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Stack**: Next.js 15 with App Router, React 19, TypeScript
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Interactive Animations**: Typewriter effect for hero text
- **Contact Forms**: Interactive booking form with success modal
- **SEO Optimized**: Static generation for better performance
- **Vercel Ready**: Optimized for Vercel deployment

## 📋 Pages

- **Homepage** (`/`): Hero section with typewriter animation, service highlights
- **Book a Call** (`/book-a-call`): Consultation booking form with comprehensive fields

## 🎨 Design System

### Colors
- **Primary Green**: `#29a366` (report-green)
- **Text Gray**: `#4e4e4e` (text-gray)
- **Coral Red**: `#e74c3c` (coral-red)

### Typography
- **Raleway**: Main font family (400, 500, 700 weights)
- **Poppins**: Accent font family (600 weight)

## 🛠️ Technologies

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Font Loading**: Google Fonts optimization
- **Deployment**: Vercel (recommended)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd report-right-2025
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📦 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will automatically detect Next.js and deploy

### Manual Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Export static files** (if needed)
   ```bash
   npm run export
   ```

## 📁 Project Structure

```
├── app/
│   ├── book-a-call/
│   │   └── page.tsx         # Booking form page
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage
├── public/
│   └── ReportRightLogo.png  # Logo asset
├── package.json
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── vercel.json             # Vercel deployment config
```

## 🎯 Key Components

### TypewriterAnimation
Animated text component that cycles through different words:
- "Reports Done Right."
- "Accounting Done Right."
- "Audits Done Right."

### Booking Form
Comprehensive consultation booking form with:
- Personal information fields
- Service preferences
- Meeting preferences
- Success modal confirmation

## 🔧 Configuration

### Tailwind Config
Custom colors and fonts are configured in `tailwind.config.ts`:

```typescript
colors: {
  'report-green': '#29a366',
  'text-gray': '#4e4e4e',
  'coral-red': '#e74c3c',
},
fontFamily: {
  'raleway': ['var(--font-raleway)', 'sans-serif'],
  'poppins': ['var(--font-poppins)', 'sans-serif'],
}
```

### Vercel Configuration
Optimized deployment settings in `vercel.json` for SPA routing.

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px
- **Large Desktop**: > 1280px

## 🎨 Brand Guidelines

### Logo Usage
- Green background with white text: "reportright."
- Always maintain aspect ratio
- Minimum size: 52px width

### Button Styles
- **Primary**: Green background, white text, rounded-full
- **Secondary**: Green border, green text, transparent background
- **Hover**: Smooth color transitions

## 📊 Performance

- **First Load JS**: ~106-107 kB
- **Page Sizes**: 2-3 kB per page
- **Static Generation**: All pages pre-rendered for optimal performance
- **Image Optimization**: Next.js automatic image optimization

## 🔍 SEO Features

- **Meta Tags**: Comprehensive title and description
- **Semantic HTML**: Proper heading hierarchy
- **Schema Markup**: Ready for structured data
- **Static Generation**: Better crawling and indexing

## 🛡️ Form Security

- **Client-side Validation**: Required field validation
- **Privacy Notice**: GDPR-compliant consent text
- **Secure Handling**: Form data handled securely

## 📞 Contact & Support

For questions about this implementation, please refer to the original design files or contact the development team.

## 📄 License

This project is proprietary to ReportRight. All rights reserved.
