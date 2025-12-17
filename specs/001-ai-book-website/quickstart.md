# Quickstart Guide: AI-Native Book Website

**Feature**: 001-ai-book-website
**Date**: 2025-12-15
**Status**: Draft

## Prerequisites

- Node.js 18.17+ (or 20.6+) LTS
- npm 9+ or yarn 1.22+
- Git
- A code editor (VS Code recommended)

## Setup Instructions

### 1. Clone and Initialize Repository

```bash
# If starting from scratch
npx create-next-app@latest ai-native-book --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

cd ai-native-book
```

### 2. Install Additional Dependencies

```bash
npm install next-themes @radix-ui/react-slot @radix-ui/react-icons
npm install -D tailwindcss-animate @types/node @types/react @types/react-dom
```

### 3. Install shadcn/ui Components

Follow the shadcn/ui installation guide:
```bash
npx shadcn-ui@latest init
npx shadcn-ui@latest add button card input label textarea
```

### 4. Project Structure Setup

Create the required directories:
```bash
mkdir -p {components/ui,content/chapters,lib,styles,types,app/{about,book,contact}}
```

### 5. Configuration Files

#### Configure Tailwind CSS for Glassmorphism
Update `tailwind.config.js` to include glassmorphism classes:

```js
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      glass: {
        'menu': '0px 4px 30px rgba(0, 0, 0, 0.1), inset 0 4px 4px rgba(255, 255, 255, 0.1)',
        'card': '0 8px 32px 0 rgba(31, 38, 135, 0.37), inset 0 4px 4px rgba(255, 255, 255, 0.1)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 0deg at 50% 50%, var(--tw-gradient-stops))',
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        btn: {
          background: "hsl(var(--btn-background))",
          "background-hover": "hsl(var(--btn-background-hover))",
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
```

#### Configure TypeScript
Ensure `tsconfig.json` has the proper paths configured for the import alias.

### 6. Environment Setup

Create `.env.local` file with environment variables (if any needed):
```env
# Add environment variables here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 7. Run the Development Server

```bash
npm run dev
```

The application will be available at http://localhost:3000

## Key Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run linting
- `npm run type-check` - Run TypeScript type checking

## Next Steps

1. Implement the theme provider component
2. Create the main layout with navigation
3. Build the home page with hero section and chapter cards
4. Implement the book page with MDX loader and progress tracking
5. Create the about and contact pages
6. Add the content chapters in MDX format
7. Implement the waitlist functionality with localStorage
8. Add performance optimizations and accessibility features