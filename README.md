# Open Account Aggregator

A comprehensive financial management platform built with React, TypeScript, and Vite. Features secure bank data integration via India's Account Aggregator framework, multi-currency support, and advanced financial analytics.

## 🚀 Features

### Core Functionality
- **Account Aggregator Integration**: Secure connection to Indian banks via AA framework
- **Multi-Currency Support**: INR, USD, EUR, GBP, JPY, AUD, CAD, SGD, CHF, CNY with real-time conversion
- **Financial Dashboards**: Personalized views for Professional, Student, and Family segments
- **Real-time Analytics**: AI-powered financial insights and health scoring
- **Dark/Light Theme**: Fully responsive design with theme persistence

### Financial Management
- **Net Worth Tracking**: Comprehensive asset and liability monitoring
- **Investment Portfolio**: Mutual funds, stocks, and alternative investments
- **Loan Management**: Home loans, personal loans with EMI tracking
- **Insurance Vault**: Policy management and renewal alerts
- **Goal Planning**: SIPs, retirement planning, and milestone tracking

### Security & Privacy
- **Bank-Grade Security**: Read-only access with consent-driven data flow
- **Zero Credential Storage**: Never stores banking credentials
- **End-to-End Encryption**: All sensitive data encrypted in transit
- **Regulatory Compliance**: Built for India's AA framework requirements

## 🛠️ Tech Stack

### Frontend
- **React 18.2** with TypeScript
- **Vite** for blazing-fast builds
- **Tailwind CSS** for responsive styling
- **Lucide Icons** for consistent iconography
- **Recharts** for data visualization

### Backend Services
- **Firebase Hosting** for deployment
- **Account Aggregator APIs** for bank data integration
- **Node.js** ecosystem for tooling

### Development Tools
- **ESLint** for code quality
- **Prettier** for formatting
- **TypeScript** for type safety
- **Vitest** for testing (planned)

## 📁 Project Structure

```
open-account-aggregator/
├── backend/                    # Business logic and financial engine
│   └── core/
│       └── financialEngine.ts  # Financial calculations and scoring
├── database/                   # Data structures and constants
│   ├── types.ts               # TypeScript interfaces and enums
│   └── constants.ts           # Application constants and mock data
├── frontend/                   # React application
│   ├── components/            # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Layout.tsx
│   │   └── Modal.tsx
│   ├── contexts/              # React context providers
│   │   └── CurrencyContext.tsx # Global currency management
│   ├── screens/               # Application views
│   │   ├── Dashboard.tsx
│   │   ├── ConsentManager.tsx
│   │   ├── Onboarding.tsx
│   │   └── Details.tsx
│   └── src/                   # Additional components
│       └── components/
├── dist/                      # Production build output
├── .gitignore                 # Git ignore rules
├── firebase.json              # Firebase hosting configuration
├── index.html                 # HTML entry point
├── package.json               # NPM dependencies and scripts
├── README.md                  # This file
├── tsconfig.json              # TypeScript configuration
└── vite.config.ts             # Vite build configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager
- Git for version control

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/open-account-aggregator.git
cd open-account-aggregator
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Build for production**
```bash
npm run build
```

5. **Preview production build**
```bash
npm run preview
```

### Deployment

#### Firebase Hosting (Recommended)
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in project
firebase init hosting

# Deploy to Firebase
npm run deploy
```

#### Alternative Deployment Options
- **Vercel**: `vercel deploy`
- **Netlify**: Connect GitHub repo to Netlify
- **GitHub Pages**: Configure in repository settings

## 🎯 Usage Guide

### 1. Initial Setup
- Complete onboarding flow
- Select user segment (Professional/Student/Family)
- Connect bank accounts via Account Aggregator

### 2. Daily Operations
- Monitor dashboard for financial health insights
- Track spending and investments
- Review alerts and recommendations
- Update financial goals

### 3. Advanced Features
- Generate financial reports
- Analyze spending patterns
- Plan for retirement
- Manage insurance policies

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file:
```env
# Firebase configuration (if using Firebase services)
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id

# Account Aggregator API keys
VITE_AA_CLIENT_ID=your_aa_client_id
VITE_AA_REDIRECT_URL=your_redirect_url
```

### Customization Options
- **Currency**: Change default currency in settings
- **Theme**: Toggle between light/dark mode
- **Segments**: Switch between user profiles
- **Notifications**: Configure alert preferences

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Maintain consistent code formatting
- Write meaningful commit messages
- Test changes thoroughly
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Account Aggregator Framework](https:// Reserve Bank of India) - For secure financial data access
- [React](https://reactjs.org/) - For the amazing UI library
- [Vite](https://vitejs.dev/) - For lightning-fast development
- [Tailwind CSS](https://tailwindcss.com/) - For utility-first CSS
- [Lucide Icons](https://lucide.dev/) - For beautiful icons

## 📞 Support

For support, email support@openaccountaggregator.com or join our [Discord community](https://discord.gg/example).

---

**Built with ❤️ for secure, intelligent financial management**