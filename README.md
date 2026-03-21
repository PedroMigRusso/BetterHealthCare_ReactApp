# BetterHealthCare React App

A modern, responsive React web application for managing patient healthcare information. Built with React 18, TypeScript, and Vite, this application provides a clean and intuitive interface to consume the **BetterHealthCareAPI** (.NET Core 8 backend).

## 🏥 About BetterHealthCare

BetterHealthCare is a comprehensive healthcare management system designed to:
- **Manage Patient Information**: Store and update patient details, health numbers, and medical history
- **Track Medical Procedures**: Record procedures performed on patients with dates and documentation
- **Handle Medical Files**: Store and manage medical documents, reports, and test results
- **Monitor Patient Actions**: Log and track medical actions, procedures, and healthcare activities

## ✨ Features

### Technology Stack
- **React 18** with TypeScript for type-safe components
- **Vite** for lightning-fast development and optimized production builds
- **Framer Motion** for smooth animations and transitions
- **Axios** with custom interceptors for API communication
- **Responsive Design** with modern glassmorphic UI components

### Application Features
- 📋 **Patient Management**: Create, view, update, and manage patient records
- 🏥 **Procedure Tracking**: Record and manage medical procedures
- 📄 **Medical File Management**: Upload and manage patient medical files
- 📊 **Patient Actions**: Log and track healthcare activities and procedures
- 🎨 **Modern UI**: Clean, accessible interface with dark theme and smooth interactions
- ⚡ **Real-time Updates**: Manage data with instant feedback and optimized API communication

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18 or higher
- **npm** or **yarn**
- **BetterHealthCareAPI** running on `https://localhost:7000` (or configure the proxy in `vite.config.ts`)

### Installation

```bash
# Clone the repository
git clone https://github.com/PedroMigRusso/BetterHealthCare_ReactApp.git
cd BetterHealthCare_ReactApp

# Install dependencies
npm install
```

### Development Server

```bash
# Start development server (runs on http://localhost:5173)
npm run dev
```

**Features:**
- Hot Module Replacement (HMR) for instant code updates
- API proxy configured for seamless communication with BetterHealthCareAPI
- Source maps for easy debugging

### Build for Production

```bash
# Build optimized production bundle
npm run build
```

### Preview Production Build

```bash
# Test the production build locally
npm run preview
```

### Linting

```bash
# Check code quality with ESLint
npm run lint
```

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── layout/          # Layout components (Header, Sidebar, etc.)
│   ├── procedures/      # Procedure-related components
│   ├── patientActions/  # Patient action components
│   └── shared/          # Shared components
├── pages/               # Page components
│   ├── Dashboard.tsx
│   ├── PatientDetail.tsx
│   ├── ProcedureDetail.tsx
│   └── ...
├── services/            # API service hooks and utilities
│   ├── api.ts           # Axios instance with interceptors
│   ├── usePatients.ts   # Patient management hook
│   └── ...
├── App.tsx              # Main App component
└── main.tsx             # Application entry point
```

## 🔗 API Integration

This application communicates with the **BetterHealthCareAPI** via RESTful endpoints. The API proxy is configured in `vite.config.ts`:

```typescript
proxy: {
  '/api': {
    target: 'https://localhost:7000',
    changeOrigin: true,
    // ... additional configuration
  }
}
```

**API Base Endpoints:**
- `GET/POST /api/patients` - Manage patients
- `GET/POST /api/procedures` - Manage procedures
- `GET/POST /api/medicalfiles` - Manage medical files
- `GET/POST /api/patientactions` - Manage patient actions

## 🎨 Design System

The application features a modern **glassmorphic dark theme** with:
- Semi-transparent backgrounds with blur effects
- Blue accent colors (`rgba(96, 165, 250)`)
- Smooth animations and transitions
- Responsive layout that works on all screen sizes

## 📋 Configuration

### Environment Variables

Create a `.env.local` file if needed (optional):

```env
VITE_API_URL=https://localhost:7000/api
```

### TypeScript Configuration

TypeScript is configured for strict type checking. See `tsconfig.json` for details.

## 🧪 Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Check TypeScript types |

## 🔒 Security Notes

- **SSL/TLS**: The development proxy communicates with the API over HTTPS (localhost:7000)
- **CORS**: API endpoints must be accessible from the frontend
- **Sensitive Data**: Do not commit sensitive configuration or credentials

## 📦 Dependencies

- `react` - UI library
- `react-dom` - DOM rendering
- `axios` - HTTP client
- `framer-motion` - Animation library
- `vite` - Build tool

See `package.json` for the complete list of dependencies and versions.

## 🤝 Contributing

When contributing to this project:
1. Follow the existing code style and patterns
2. Ensure all components are properly typed with TypeScript
3. Test API integration changes thoroughly
4. Keep the UI consistent with the established design system

## 📝 License

This project is part of the BetterHealthCare system.

## 🔗 Related Repositories

- **BetterHealthCareAPI**: `.NET Core 8` backend API
- **BetterHealthCare**: Main project repository

## Project Structure

```
src/
├── components/      # React components
├── services/        # API services and utilities
├── pages/          # Page components
├── App.tsx         # Main App component
├── main.tsx        # Application entry point
├── index.css       # Global styles
└── App.css         # App component styles
```

## API Integration

The app connects to the BetterHealthCare API running at `https://localhost:7000`. 

API endpoints available:
- `GET /api/patients` - Get all patients
- `GET /api/patients/{id}` - Get patient by ID
- `POST /api/patients` - Create new patient
- `GET /api/medicalfiles` - Get medical files
- `GET /api/patientactions` - Get patient actions
- `GET /api/procedures` - Get procedures

## Development

Edit files in the `src/` directory and changes will automatically reload thanks to Vite's HMR.

## Building for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

## License

MIT
