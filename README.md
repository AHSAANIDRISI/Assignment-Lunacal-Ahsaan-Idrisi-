# Figma Assignment - Dashboard Widgets

A production-ready Next.js 14 application featuring a beautiful dark-themed dashboard with tab-based content and an interactive gallery widget. Built with TypeScript, Tailwind CSS, and the App Router.

## 🎨 Features

- **Tabs Widget**: Interactive tabs showing "About Me", "Experiences", and "Recommended" content
- **Gallery Widget**: Image gallery with neumorphic design, navigation controls, and "Add Image" functionality
- **Responsive Design**: Optimized for both desktop (≥768px) and mobile devices
- **Smooth Animations**: Hover effects with scale transforms and shadow transitions
- **Custom Color Palette**: Tailored dark theme matching the Figma design
- **TypeScript**: Full type safety throughout the application

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
figma-assignment/
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Main page component
│   └── globals.css      # Global styles and Tailwind directives
├── components/
│   ├── TabsWidget.tsx   # Tab-based content widget
│   └── GalleryWidget.tsx # Image gallery widget
├── public/              # Static assets
├── tailwind.config.ts   # Tailwind configuration with custom colors
├── tsconfig.json        # TypeScript configuration
├── next.config.js       # Next.js configuration
└── package.json         # Dependencies and scripts
```

## 🎨 Design System

### Colors

- **Dark Background**: `#282C34`
- **Card Background**: `#2D323E`
- **Hover State**: `#3A3F47`
- **Accent**: `#3A404B`
- **Text Gray**: `#A0A0A0`
- **Text Light**: `#FFFFFF`

### Shadows

- **Soft Shadow**: Neumorphic soft elevation
- **Hover Scale**: 1.05x on gallery images
- **Shadow-2xl**: Enhanced shadow on hover

## 🛠️ Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with default settings

### Deploy to Netlify

1. Push your code to GitHub
2. Import your repository on [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `.next`

## 🎯 Key Components

### TabsWidget
- Interactive tab switching
- Content for About Me, Experiences, and Recommended sections
- Scrollable content area
- Help icon button

### GalleryWidget
- Image display with neumorphic design
- Navigation arrows for browsing images
- "Add Image" button for dynamic image addition
- Smooth hover effects (scale-105 + shadow-2xl)
- Grid icon indicator

## 📝 Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Turbopack** - Fast bundler for development

## 📄 License

This project is created as an assignment submission.

## 👨‍💻 Author

Built with attention to detail and pixel-perfect design implementation.
