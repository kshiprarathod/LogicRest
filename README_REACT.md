# 🌊 Reacto Platform - STP Monitoring System

A highly interactive, modern React.js-based frontend prototype for real-time sewage treatment plant (STP) monitoring with AI-powered insights and intelligent alerting.

## 🎯 Features

### Core Features
- ✅ **Real-time Monitoring**: Live dashboards with auto-updating metrics every 3 seconds
- ✅ **Interactive KPI Cards**: Visual status indicators with trend arrows and progress bars
- ✅ **Modern Charts**: BOD, COD, and Turbidity trends using Recharts
- ✅ **Smart Alerts System**: Severity-based alerts with AI suggestions
- ✅ **Admin Dashboard**: Multi-client management and analytics
- ✅ **User Dashboard**: Plant-specific monitoring and reporting
- ✅ **Responsive Design**: Mobile, tablet, and desktop optimized
- ✅ **Smooth Animations**: Professional transitions and hover effects

### Monitoring Metrics
- **Inflow** (MLD) - Water input volume
- **BOD** (mg/L) - Biological Oxygen Demand
- **COD** (mg/L) - Chemical Oxygen Demand
- **Turbidity** (NTU) - Water clarity
- **Chlorine Level** (mg/L) - Disinfection
- **pH** - Acidity/Alkalinity
- **Temperature** (°C)

## 📦 Tech Stack

- **Frontend Framework**: React 18.2+
- **Routing**: React Router v6
- **Styling**: Tailwind CSS 3.3+
- **Charts**: Recharts 2.10+
- **Icons**: Lucide React
- **Build Tool**: Vite 4.4+
- **State Management**: React Context API

## 🚀 Quick Start

### Prerequisites
- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. **Clone or Navigate to Project**
```bash
cd c:/Users/Kshipra\ Rathod/OneDrive/Desktop/LogicRest
```

2. **Install Dependencies**
```bash
npm install
```

3. **Start Development Server**
```bash
npm run dev
```

The app will open automatically at `http://localhost:3000`

4. **Build for Production**
```bash
npm run build
```

## 👤 Demo Credentials

### User Login
- **Email**: `rajesh@buildingco.com`
- **Password**: `password123`
- **Role**: User

### Admin Login
- **Email**: `admin@reacto.com`
- **Password**: `admin123`
- **Role**: Admin

*Both are pre-filled in the login form for demo purposes*

## 📁 Project Structure

```
src/
├── pages/
│   ├── LoginPage.jsx          # Authentication page
│   ├── UserDashboard.jsx      # Client/user dashboard
│   ├── AdminDashboard.jsx     # Admin control panel
│   └── LandingPage.jsx        # Homepage
├── components/
│   └── Common.jsx             # Reusable UI components
├── context/
│   └── AppContext.jsx         # Global state management
├── data/
│   └── mockData.js            # Mock/dummy data
├── App.jsx                    # Main app component & routing
├── main.jsx                   # React entry point
└── index.css                  # Global styles & Tailwind imports
```

## 🎨 UI Components

### KPI Card
Displays metrics with status colors, trends, and progress bars
- Status: `normal` | `warning` | `critical`
- Trend: `up` | `down` | `stable`
- Visual progress bar for max values

### Alert Card
Shows system alerts with severity levels and AI suggestions
- Severity: `critical` | `warning` | `info`
- Actionable suggestions
- Mark as read functionality

### Stat Box
Summary statistics with percentage changes
- Icon support
- Change indicators
- Clean layout

### Status Badge
Visual status indicators
- Supports: `online`, `offline`, `active`, `inactive`, `operational`

## 📊 Real-time Updates

The system simulates real-time data updates:
- **Update Interval**: Every 3 seconds
- **Data Simulation**: Uses randomized variations on base metrics
- **Realistic Values**: BOD, COD fluctuate within expected ranges
- **Trend Tracking**: Tracks if values are increasing, decreasing, or stable

## 🔐 Authentication Flow

1. **Landing Page**: Overview and CTA buttons
2. **Login Page**: Email, password, role selection
3. **Protected Routes**: Validated role-based access
4. **Logout**: Clears session and returns to landing

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px+

All views optimized for touch and mouse interaction.

## 🎯 User Workflows

### User (Plant Manager)
1. Login with user credentials
2. View real-time monitoring dashboard
3. Check alerts and set alert preferences
4. View historical reports and analytics
5. Monitor device status
6. Logout

### Admin
1. Login with admin credentials
2. View system-wide statistics
3. Manage multiple clients
4. Monitor all devices/sensors
5. View consolidated alerts
6. Access detailed reports
7. Logout

## 🖼️ Key Pages

### Landing Page
- Feature highlights
- Company metrics
- CTA buttons
- Navigation

### Login Page
- Email/password fields
- Role toggle (User/Admin)
- Demo credentials pre-filled
- Responsive card design

### User Dashboard (3 tabs)
1. **Overview** - KPI cards, charts, AI guidance
2. **Alerts** - Severity filtering, suggestions
3. **Reports** - Monthly analytics, compliance

### Admin Dashboard (4 tabs)
1. **Overview** - Charts, health distribution
2. **Clients** - Table with search, edit, delete
3. **Devices** - Sensor status and accuracy
4. **Alerts** - System-wide alert management

## 🔧 Customization

### Change Theme Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      success: '#your-color',
      warning: '#your-color',
      danger: '#your-color',
    }
  }
}
```

### Modify Mock Data
Edit `src/data/mockData.js`:
- Plant metrics and thresholds
- Alerts and suggestions
- Client information
- Device details
- Report data

### Adjust Update Interval
In `src/context/AppContext.jsx`, change:
```javascript
const interval = setInterval(() => {
  // Change 3000 to your preferred milliseconds
}, 3000);
```

## 📈 Performance Features

- **Code Splitting**: Route-based lazy loading
- **Optimized Charts**: Efficient re-renders with Recharts
- **Event Delegation**: Optimized event handling
- **Memoization**: React Context prevents unnecessary re-renders
- **CSS Optimizations**: Tailwind tree-shaking in production

## 🚀 Deployment

### To Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### To Netlify
```bash
# Build
npm run build

# Deploy dist/ folder to Netlify
```

### Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## 📝 Mock Data Structure

The system includes comprehensive mock data for:
- **Plant Metrics**: Real-time values with status
- **Alerts**: 4 sample alerts with severity levels
- **Clients**: 3 sample client companies
- **Devices**: 4 sensor devices with status
- **Reports**: 2 months of historical data
- **Dashboard Stats**: Overall system statistics

All data is self-contained and doesn't require backend integration.

## 🐛 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📞 Support & Troubleshooting

### Common Issues

**Port 3000 already in use**
```bash
npm run dev -- --port 3001
```

**Tailwind styles not showing**
- Clear cache: `rm -rf node_modules dist`
- Reinstall: `npm install`
- Rebuild: `npm run build`

**Real-time updates not working**
- Check browser console for errors
- Verify AppContext is wrapped around your component tree
- Ensure user is authenticated

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Recharts Documentation](https://recharts.org)
- [React Router Docs](https://reactrouter.com)

## 🎓 Learning Outcomes

This prototype demonstrates:
- ✅ Modern React patterns (Context, Hooks, Routing)
- ✅ Responsive design with Tailwind CSS
- ✅ Data visualization with Recharts
- ✅ Complex state management
- ✅ Real-time data simulation
- ✅ Role-based access control
- ✅ Professional UI/UX patterns
- ✅ Production-ready code structure

## 📄 License

MIT License - Free for educational and commercial use

## 🎉 Credits

Built with React, Tailwind CSS, and Recharts for STP monitoring excellence.

---

**Ready to monitor? Start the development server with `npm run dev` and explore the Reacto Platform! 🚀**
