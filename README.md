# SaaS Dashboard

A modern, responsive SaaS dashboard built with React, Vite, and Tailwind CSS. This dashboard provides a comprehensive interface for managing orders, analytics, and business operations with a clean, professional design.

## Features

- 📊 **Analytics Dashboard** - Revenue charts, projections, and key metrics
- 📋 **Order Management** - Complete order listing with pagination and filtering
- 🎨 **Dark/Light Theme** - Toggle between dark and light modes
- 📱 **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- 🗺️ **Revenue Mapping** - Interactive world map showing revenue distribution
- 📈 **Data Visualization** - Charts and graphs using Recharts library
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development and builds

## Tech Stack

- **Frontend**: React 19.1.1
- **Build Tool**: Vite 7.1.6
- **Styling**: Tailwind CSS 4.1.13
- **Charts**: Recharts 3.2.1
- **Icons**: Lucide React 0.544.0
- **Animations**: Framer Motion 12.23.16

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/saas-dashboard.git
cd saas-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Card.jsx
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   └── ...
├── pages/              # Page components
│   ├── Dashboard.jsx
│   └── OrdersList.jsx
├── context/            # React context providers
│   └── ThemeContext.jsx
├── assets/             # Static assets
└── main.jsx           # Application entry point
```

## Deployment

This project is configured for easy deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

The project includes a `vercel.json` configuration file for optimal deployment settings.

## Features Overview

### Dashboard
- Revenue analytics with interactive charts
- Projection graphs and trend analysis
- Top products and sales performance
- Revenue distribution map

### Orders Management
- Comprehensive order listing
- Search and filter functionality
- Pagination for large datasets
- Status tracking and management
- Responsive table design

### Theme Support
- Dark and light mode toggle
- Persistent theme preference
- Smooth transitions between themes

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
