# WealthTrack Project Summary

## Overview
WealthTrack is a comprehensive financial management application designed to provide users with insights into their financial health using India's Account Aggregator (AA) framework. The application offers multi-segment financial tracking with professional, student, and family financial management tools.

## Project Architecture
The application follows a three-tier architecture:

### Frontend
- **Technology Stack**: React 18.2, TypeScript, Vite, Tailwind CSS
- **Components**: Reusable UI elements including buttons, cards, layouts, and modals
- **Screens**: Dashboard, Consent Manager, Onboarding, Segments, and Details views
- **Features**: Responsive design, dark/light theme support, interactive charts using Recharts

### Backend
- **Core Logic**: Financial calculation engine ([financialEngine.ts](file:///c/Users/nithi/Downloads/wealthtrack%20(6)/backend/core/financialEngine.ts))
- **Business Logic**: Account aggregation, financial health scoring, risk assessment
- **API Integration**: Secure connection to India's Account Aggregator framework

### Database
- **Type Definitions**: Interface definitions for financial data structures
- **Constants**: Application-wide constants and configurations

## File Organization
```
wealthtrack/
├── frontend/                 # UI components and screens
│   ├── App.tsx              # Main application component
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Layout.tsx
│   │   └── Modal.tsx
│   ├── screens/             # Application screens
│   │   ├── ConsentManager.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Details.tsx
│   │   ├── Onboarding.tsx
│   │   └── Segments.tsx
│   └── src/
│       ├── components/
│       │   └── InsightCard.tsx
│       └── screens/
│           └── Dashboard.tsx
├── backend/                  # Business logic
│   └── core/
│       └── financialEngine.ts # Financial calculations
├── database/                 # Data structures
│   ├── types.ts             # Type definitions
│   └── constants.ts         # Application constants
├── launch_app.py            # Python launcher script
├── launch.bat               # Windows batch launcher
├── package.json             # NPM dependencies
└── README.md                # Project documentation
```

## Application Features
- Multi-segment financial tracking (Professional, Student, Family)
- Real-time financial health analytics
- Account Aggregator integration for secure bank data access
- Dark/Light theme support
- Mobile-responsive design
- Interactive financial dashboards with charts and insights

## Security
WealthTrack is a read-only financial application that:
- Never stores banking credentials
- Uses India's Account Aggregator framework for secure data access
- Provides explicit consent management
- Maintains strict privacy controls

## Launching the Application
The project includes two launcher options:

### Python Launcher (Cross-platform)
```bash
python launch_app.py
```
This script automatically:
1. Checks for Node.js and npm installation
2. Creates environment files
3. Installs dependencies
4. Starts the development server
5. Opens the app in Chrome browser

### Batch Launcher (Windows)
```cmd
launch.bat
```
Provides the same functionality specifically for Windows users.

## Development
The application is built with:
- React 18.2.0
- TypeScript for type safety
- Vite for fast development and builds
- Tailwind CSS for styling
- Lucide React for icons
- Recharts for data visualization

## Getting Started
1. Ensure Node.js and npm are installed
2. Run either `python launch_app.py` or `launch.bat`
3. The application will automatically install dependencies and open in your browser
4. Navigate to different financial segments to explore insights