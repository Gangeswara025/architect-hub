<div align="center">

<img src="public/favicon.svg" alt="ArchEstimate AI Logo" width="80" height="80"/>

# ArchEstimate AI

### 🏗️ AI-Powered Construction Cost Estimation Platform

**Generate accurate construction cost estimates in minutes — built for architects, civil engineers & contractors across India.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)
[![Recharts](https://img.shields.io/badge/Recharts-3-22B5BF?style=for-the-badge)](https://recharts.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

[🚀 Live Demo](#) · [📖 Documentation](#) · [🐛 Report Bug](https://github.com/Gangeswara025/architect-hub/issues) · [✨ Request Feature](https://github.com/Gangeswara025/architect-hub/issues)

</div>

---

## 📋 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Screenshots](#-screenshots)
- [Pages & Routes](#-pages--routes)
- [Pricing Plans](#-pricing-plans)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🏛️ About the Project

**ArchEstimate AI** is a modern SaaS web application designed for construction professionals in India. It streamlines the entire estimation workflow — from creating detailed cost estimates and material breakdowns to generating professional client quotations and tracking projects on an analytics-rich dashboard.

> 💡 **Mission:** Reduce construction estimation time by **95%** using intelligent automation tailored to Indian construction standards and market rates.

### Why ArchEstimate AI?

- ✅ Built specifically for **Indian construction standards**
- ✅ Trusted by **100+ architects** across Tamil Nadu
- ✅ Supports **₹2Cr+ worth of projects** estimated
- ✅ Covers Residential, Commercial, and Industrial projects
- ✅ Clean, modern UI with real-time charts & analytics

---

## ✨ Features

| Feature | Description |
|---|---|
| 🧮 **Cost Estimation** | Generate accurate estimates using algorithms tailored for Indian construction |
| 📄 **Quotation Generator** | Create and share professional PDF quotations with clients instantly |
| 🧱 **Material Breakdown** | Detailed quantity take-off with current market rates |
| 📁 **Project Management** | Track projects, clients, and estimates in a unified dashboard |
| 📊 **Analytics Dashboard** | Visual charts for monthly estimates, revenue, and project distribution |
| 📈 **Reports** | Comprehensive performance and financial reports |
| ⚙️ **Settings** | Customize your profile, company details, and preferences |
| 🔔 **Toast Notifications** | Real-time feedback on all user actions |
| 🔒 **Auth Flow** | Protected routes with login/logout session management |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [React 19](https://react.dev/) |
| **Build Tool** | [Vite 8](https://vitejs.dev/) |
| **Routing** | [React Router DOM v7](https://reactrouter.com/) |
| **Charts** | [Recharts v3](https://recharts.org/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Styling** | Vanilla CSS with CSS Variables |
| **Linting** | ESLint + React Hooks Plugin |

---

## 📁 Project Structure

```
architect-hub/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   └── hero.png
│   ├── components/
│   │   └── ToastContainer.jsx       # Global notification system
│   ├── layouts/
│   │   └── DashboardLayout.jsx      # Sidebar + main layout wrapper
│   ├── pages/
│   │   ├── LandingPage.jsx          # Public marketing page
│   │   ├── LandingPage.css
│   │   ├── LoginPage.jsx            # Authentication page
│   │   ├── DashboardPage.jsx        # Main analytics dashboard
│   │   ├── ProjectsPage.jsx         # Project listing & management
│   │   ├── EstimatePage.jsx         # Cost estimation tool
│   │   ├── QuotationPage.jsx        # Quotation builder
│   │   ├── ReportsPage.jsx          # Reports & analytics
│   │   └── SettingsPage.jsx         # User & app settings
│   ├── App.jsx                      # Root app with routing & context
│   ├── main.jsx                     # React entry point
│   └── index.css                    # Global design system & tokens
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- **Node.js** `>=18.x` — [Download](https://nodejs.org/)
- **npm** `>=9.x` (comes with Node.js)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Gangeswara025/architect-hub.git
   cd architect-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server with HMR |
| `npm run build` | Build production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks across the codebase |

---

## 📸 Screenshots

> *Dashboard, Estimation Tool, and Quotation Generator views*

| Landing Page | Dashboard | Estimate Tool |
|---|---|---|
| *(Marketing page with pricing)* | *(Analytics + charts)* | *(Cost calculator)* |

---

## 🗺️ Pages & Routes

| Route | Page | Access |
|---|---|---|
| `/` | Landing Page | Public |
| `/login` | Login Page | Public |
| `/dashboard` | Dashboard | 🔒 Protected |
| `/dashboard/projects` | Projects | 🔒 Protected |
| `/dashboard/estimates` | Estimate Tool | 🔒 Protected |
| `/dashboard/quotation` | Quotation Builder | 🔒 Protected |
| `/dashboard/reports` | Reports | 🔒 Protected |
| `/dashboard/settings` | Settings | 🔒 Protected |

---

## 💰 Pricing Plans

| Plan | Price | Highlights |
|---|---|---|
| **Basic** | ₹999/month | 10 projects, PDF quotations, Email support |
| **Professional** ⭐ | ₹2,499/month | Unlimited projects, AI estimation, Custom branding, 3 users |
| **Enterprise** | ₹5,999/month | White-label, API access, Dedicated account manager |

---

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place! Any contributions you make are **greatly appreciated**.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

---

## 📬 Contact

**ArchEstimate AI Team**

- 📧 Email: [hello@archestimate.ai](mailto:hello@archestimate.ai)
- 📞 Phone: +91 98765 43210
- 📍 Location: Coimbatore, Tamil Nadu, India
- 🐙 GitHub: [@Gangeswara025](https://github.com/Gangeswara025)

---

<div align="center">

Made with ❤️ in India &nbsp;|&nbsp; © 2026 ArchEstimate AI

⭐ **Star this repo if you found it helpful!** ⭐

</div>
