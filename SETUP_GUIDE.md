# 🚀 Reacto Platform - Complete Setup Guide

## Project Overview

**Reacto Platform** is a production-grade, highly interactive React.js frontend prototype for real-time sewage treatment plant (STP) monitoring. It combines modern UI patterns, responsive design, and real-time data simulation to create a professional SaaS experience.

### What's Included

- ✅ Complete React 18 application with Vite
- ✅ Tailwind CSS for responsive styling
- ✅ Recharts for beautiful data visualization
- ✅ React Router for navigation
- ✅ Mock data system with realistic values
- ✅ Real-time data simulation (updates every 3 seconds)
- ✅ Role-based access control (User/Admin)
- ✅ Context API for state management
- ✅ Mobile-responsive design
- ✅ Production-ready code structure

---

## 📋 Prerequisites

Before you start, ensure you have:

1. **Node.js** (v16+ recommended, v18+ ideal)
   - Download: https://nodejs.org
   - Verify: `node --version` && `npm --version`

2. **npm or yarn** (typically bundled with Node.js)

3. **Code Editor** (optional but recommended)
   - VS Code (recommended)
   - WebStorm
   - Sublime Text

---

## 🔧 Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd "c:/Users/Kshipra Rathod/OneDrive/Desktop/LogicRest"
```

Or if you're on a different path:
```bash
cd /path/to/LogicRest
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all required packages:
- React & React DOM
- React Router DOM
- Recharts
- Tailwind CSS
- Vite & build tools

**Expected time**: 2-5 minutes depending on internet speed

### Step 3: Start Development Server

```bash
npm run dev
```

You should see:
```
  VITE v4.4.x  ready in 300 ms

  ➜  Local:   http://localhost:3000/
  ➜  Press h to show help
```

The browser will automatically open to http://localhost:3000

---

## 🎮 First-Time User Guide

### Landing Page (Home)
- Shows Reacto branding and features
- Click "Get Started" or "Sign In" buttons

### Login Page
- **Demo credentials are pre-filled**
- Choose role (User or Admin)
- Click "Sign In"

### User Dashboard
Perfect for plant managers and operators:
1. **Overview Tab** - Real-time KPI metrics and charts
2. **Alerts Tab** - System alerts with suggestions
3. **Reports Tab** - Monthly statistics and compliance

### Admin Dashboard
Perfect for system administrators:
1. **Overview Tab** - Network health and performance
2. **Clients Tab** - Manage client companies
3. **Devices Tab** - Monitor all sensors
4. **Alerts Tab** - System-wide alerts

---

## 🧪 Testing Features

### Real-Time Monitoring
- Watch metrics update automatically every 3 seconds
- Click on metric values to animate counters
- Hover over cards for smooth effects

### Alerts
- Click "Alert" tab to view all system alerts
- Filter by severity (Critical/Warning/All)
- Mark alerts as read
- View AI-generated suggestions

### Interactive Charts
- Hover over charts for tooltips
- Charts show 24-hour trends for BOD & COD
- Trackbar chart shows turbidity distribution

### Admin Functions
- Search clients by name
- Edit/delete client records
- Export data (UI simulation)
- Add new clients
- Monitor device status

---

## 📂 Project Structure Explained

```
LogicRest/                          # Project root
├── src/
│   ├── pages/                      # Page components
│   │   ├── LoginPage.jsx          # Auth page
│   │   ├── UserDashboard.jsx      # User view
│   │   ├── AdminDashboard.jsx     # Admin view
│   │   └── LandingPage.jsx        # Homepage
│   ├── components/
│   │   └── Common.jsx             # Reusable components
│   │       ├── KPICard
│   │       ├── AlertCard
│   │       ├── StatusBadge
│   │       └── StatBox
│   ├── context/
│   │   └── AppContext.jsx         # Global state
│   │       ├── Authentication
│   │       ├── Real-time data
│   │       └── Alert management
│   ├── data/
│   │   └── mockData.js            # All dummy data
│   │       ├── mockPlantData
│   │       ├── mockAlerts
│   │       ├── mockClients
│   │       └── Real-time simulator
│   ├── App.jsx                    # Main app + routing
│   ├── main.jsx                   # React entry point
│   └── index.css                  # Global styles
├── index.html                     # HTML entry point
├── vite.config.js                 # Vite configuration
├── tailwind.config.js             # Tailwind configuration
├── postcss.config.js              # PostCSS configuration
├── package.json                   # Dependencies
├── package-lock.json              # Dependency lock
├── .gitignore                     # Git ignore rules
├── README_REACT.md                # Full documentation
└── SETUP_GUIDE.md                # This file

```

---

## 🎨 Customization Guide

### Change Color Theme

Edit `src/tailwind.config.js`:

```javascript
// From:
theme: {
  extend: {
    colors: {
      primary: '#0066cc',
      success: '#22c55e',
      warning: '#eab308',
      danger: '#ef4444',
    }
  }
}

// To your preferred colors:
theme: {
  extend: {
    colors: {
      primary: '#your-blue',
      success: '#your-green',
      warning: '#your-yellow',
      danger: '#your-red',
    }
  }
}
```

### Modify Company Name

Edit `src/pages/LandingPage.jsx` and `src/pages/LoginPage.jsx`:

```javascript
// Change from:
<h1 className="text-4xl font-bold text-white">Reacto</h1>

// To:
<h1 className="text-4xl font-bold text-white">Your Company Name</h1>
```

### Add Real Backend Integration

Replace mock data in `src/context/AppContext.jsx`:

```javascript
// Replace mock data calls with axios/fetch:
import axios from 'axios';

const plantData = await axios.get('/api/plants/001');
const alerts = await axios.get('/api/alerts');
// etc.
```

### Change Real-Time Update Frequency

Edit `src/context/AppContext.jsx`:

```javascript
// Find this line:
const interval = setInterval(() => {
  setPlantData(prev => simulateRealtimeData(prev));
}, 3000); // 3000 = 3 seconds

// Change 3000 to your preferred interval (in milliseconds)
// 5000 = 5 seconds
// 1000 = 1 second
```

---

## 🚀 Building for Production

### Create Optimized Build

```bash
npm run build
```

This creates an optimized `dist/` folder (~500KB gzipped)

### Test Production Build

```bash
npm run preview
```

This serves your production build locally for testing

### Deploy to Hosting

#### Vercel (Recommended)
```bash
npm install -g vercel
vercel
# Follow prompts
```

#### Netlify
```bash
# Build
npm run build

# Drag dist/ folder to Netlify or use Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

#### GitHub Pages
```bash
# Update vite.config.js with base path
# Then:
npm run build
# Push dist/ to gh-pages branch
```

---

## 🔑 Demo Accounts

### User Account
```
Email: rajesh@buildingco.com
Password: password123
Role: User (Plant Manager)
Plant: Central STP - Mumbai
```

### Admin Account
```
Email: admin@reacto.com
Password: admin123
Role: Admin
```

Both accounts have demo data pre-filled for immediate testing.

---

##  Common Issues & Solutions

### Issue: Port 3000 Already in Use

**Solution:**
```bash
# Use a different port
npm run dev -- --port 3001

# Or kill the process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:3000 | xargs kill -9
```

### Issue: Tailwind Styles Not Loading

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Issue: Chart Not Displaying

**Ensure:**
- Recharts is installed: `npm list recharts`
- Container has defined height
- Data is properly formatted (see mockChartData.js)

### Issue: Real-Time Updates Not Working

**Check:**
1. Browser console for errors (F12)
2. User is authenticated
3. AppContext is wrapping the component
4. JavaScript is enabled

---

## 📱 Testing on Different Devices

### Mobile Testing
```bash
# Find your machine's IP
# Windows: ipconfig | findstr IPv4
# macOS/Linux: ifconfig | grep inet

# Then on mobile (same wifi):
http://YOUR_IP:3000
```

### Browser DevTools
- **Chrome**: F12 → Device Toolbar (Ctrl+Shift+M)
- **Firefox**: F12 → Responsive Design Mode (Ctrl+Shift+M)

### Responsive Breakpoints
- Mobile: 320px - 640px ✓
- Tablet: 641px - 1024px ✓
- Desktop: 1025px+ ✓

---

## 🔐 Security Notes

⚠️ **Important**: This is a frontend prototype with mock data.

For production deployment:
- Don't hardcode credentials
- Use environment variables (.env)
- Implement proper authentication (JWT, OAuth)
- Add backend API security
- Use HTTPS/SSL
- Implement CORS properly
- Add rate limiting
- Validate all inputs

---

## 📊 Data Structure Reference

### Plant Metrics
```javascript
{
  inflow: { value: 450, unit: "MLD", status: "normal", trend: "up" },
  bod: { value: 65, unit: "mg/L", status: "warning", trend: "down" },
  cod: { value: 145, unit: "mg/L", status: "warning", trend: "up" },
  turbidity: { value: 3.2, unit: "NTU", status: "normal", trend: "stable" },
  pH: { value: 7.2, unit: "pH", status: "normal" },
  temperature: { value: 28, unit: "°C", status: "normal" }
}
```

### Alert Structure
```javascript
{
  id: 1,
  type: "HIGH_BOD",
  severity: "warning", // critical, warning, info
  message: "BOD level is increasing steadily",
  plant: "Central STP - Mumbai",
  timestamp: Date,
  read: false,
  suggestion: "Increase aeration rate..."
}
```

### Status Colors
- `normal`: Green (#22c55e)
- `warning`: Yellow (#eab308)
- `critical`: Red (#ef4444)

---

## 🎓 Educational Value

This prototype teaches:
- ✅ Modern React patterns and hooks
- ✅ Responsive design with Tailwind CSS
- ✅ Data visualization with Recharts
- ✅ State management with Context API
- ✅ Routing with React Router
- ✅ Component composition and reusability
- ✅ Real-time data simulation
- ✅ Authentication patterns
- ✅ Production-ready code structure

---

## 📚 Further Learning

### React
- Official Docs: https://react.dev
- Hook patterns: https://react.dev/reference/react/hooks

### Tailwind CSS
- Official Docs: https://tailwindcss.com
- Learn: https://tailwindcss.com/docs/responsive-design

### Recharts
- Docs: https://recharts.org
- Examples: https://recharts.org/examples

### Vite
- Guide: https://vitejs.dev/guide

---

## ✅ Checklist Before Going Live

- [ ] No console errors (F12)
- [ ] All pages responsive on mobile
- [ ] All buttons clickable and working
- [ ] Real-time updates functioning
- [ ] Alerts displaying correctly
- [ ] Charts rendering properly
- [ ] Login/logout working
- [ ] Role-based access working
- [ ] Performance acceptable (< 3 second load)

---

## 🆘 Need Help?

### Common Commands Reference
```bash
npm install              # Install dependencies
npm run dev             # Start dev server
npm run build           # Create production build
npm run preview         # Preview production build
npm list                # List all packages
npm update              # Update dependencies
npm install package-name # Install specific package
```

### Documentation Files
- `README_REACT.md` - Full feature documentation
- `SETUP_GUIDE.md` - This file
- `src/data/mockData.js` - Data structure examples

### Browser Compatibility
- Chrome 90+ ✓
- Firefox 88+ ✓
- Safari 14+ ✓
- Edge 90+ ✓

---

## 🎉 You're Ready!

Your Reacto Platform is now set up and ready to use. Start with:

```bash
npm run dev
```

Then explore the platform, test the features, and customize as needed. Happy building! 🚀

---

**Last Updated**: 2024 | **Version**: 1.0.0
