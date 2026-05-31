# Yuktha Tag - Website & Mobile App

A modern Angular standalone application for **Yuktha Tag** — Defense · Trade · Excellence.

Built with Angular 21 (standalone components) and Capacitor for iOS/Android mobile deployment.

## Project Structure

```
yukthatag-web/
├── src/
│   ├── app/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── header/       # Navigation & top bar
│   │   │   ├── hero/         # Hero banner section
│   │   │   ├── features/     # Trust badges/features strip
│   │   │   ├── services/     # Core services grid
│   │   │   └── footer/       # Site footer
│   │   ├── pages/            # Route-level page components
│   │   │   ├── home/         # Homepage
│   │   │   ├── about/        # About Us page
│   │   │   ├── contact/      # Contact form page
│   │   │   └── services-page/# Detailed services page
│   │   ├── app.ts            # Root component
│   │   ├── app.routes.ts     # Application routing
│   │   └── app.config.ts     # App configuration
│   ├── styles.scss           # Global styles & variables
│   └── index.html            # Entry HTML
├── android/                  # Capacitor Android project
├── ios/                      # Capacitor iOS project
├── capacitor.config.ts       # Capacitor configuration
└── package.json
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+
- Angular CLI (installed as dev dependency)

### Development

```bash
# Install dependencies
npm install

# Start development server
npm start
# App runs at http://localhost:4200

# Build for production
npm run build
```

### Mobile Development

#### Android
```bash
# Build and open in Android Studio
npm run mobile:android
```

#### iOS (requires macOS with Xcode)
```bash
# Build and open in Xcode
npm run mobile:ios
```

#### Sync web assets to mobile
```bash
npm run cap:sync
```

## Design Features

- **Responsive Design**: Mobile-first approach with breakpoints at 480px, 768px, and 992px
- **Sticky Navigation**: Header sticks on scroll with shadow effect
- **Mobile Menu**: Hamburger menu with slide-in navigation for mobile
- **Lazy Loading**: Route-level code splitting for optimal performance
- **Accessible**: ARIA labels, semantic HTML, keyboard navigation support
- **Modern Angular**: Standalone components, new control flow syntax (@for, @if)

## Adding Real Images

Replace the placeholder files in `public/assets/images/` with actual images:
- `fighter-jet.png` - Fighter jet/defense image
- `tank.png` - Military tank image
- `train.png` - Indian Railways train image

## Technology Stack

- **Framework**: Angular 21 (Standalone)
- **Styling**: SCSS with CSS custom properties
- **Icons**: Font Awesome 6
- **Fonts**: Google Fonts (Poppins)
- **Mobile**: Capacitor 8 (iOS & Android)
- **Routing**: Angular Router with lazy loading
