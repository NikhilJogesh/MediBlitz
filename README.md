This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).
# MediBlitz

A modern, full-stack medical dashboard and analytics platform for healthcare professionals, built with Next.js, Material UI, Tailwind CSS, and a Python FastAPI backend for AI-powered predictions.

![MediBlitz Dashboard Screenshot](public/mediblitz-dashboard.png)

## Features

- **Beautiful Stripe-inspired UI**: Clean, modern navigation bar and landing page.
- **Interactive Dashboards**: Animated widgets, advanced charts, and real-time patient analytics.
- **AI Cancer Predictor**: Upload MRI images and get instant predictions using a deep learning model (FastAPI + TensorFlow backend).
- **Insulin Tracker**: Visualize glucose trends and stats for diabetic patients.
- **Patient Database**: Secure admin login, patient management, and risk breakdowns.
- **Material UI + Tailwind CSS**: Custom red & white theme, responsive and accessible.
- **Framer Motion Animations**: Smooth transitions and engaging UI effects.
- **Recharts**: Advanced, interactive data visualizations.

## Tech Stack

- **Frontend**: Next.js 15, React 19, Material UI, Tailwind CSS, Framer Motion, Recharts
- **Backend**: FastAPI (Python), MongoDB, TensorFlow (for cancer prediction)
- **Authentication**: Simple admin login (can be extended)

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.10+
- MongoDB (local or cloud)

### 1. Install Frontend Dependencies
```bash
npm install
```

### 2. Start the Next.js Frontend
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the app.

### 3. Set Up the Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

The FastAPI backend will run on [http://localhost:8000](http://localhost:8000).

### 4. Environment Variables
Create a `.env` file in the root and backend folders for credentials:
```
NEXT_PUBLIC_ADMIN_USERNAME=admin
NEXT_PUBLIC_ADMIN_PASSWORD=yourpassword
MONGODB_URI=mongodb://localhost:27017/mediblitz
```

## Project Structure
```
mediblitz/
├── app/                # Next.js frontend (pages, components, styles)
│   ├── components/     # Navbar, DashboardWidgets, AddPatientForm, etc.
│   ├── database/       # Patient dashboard page
│   ├── insulin-tracker/# Glucose dashboard page
│   ├── cancer-predictor/# Cancer prediction page
│   └── ...
├── backend/            # FastAPI backend (main.py, models, etc.)
├── public/             # Static assets (images, icons)
├── scripts/            # DB seed/test scripts
├── README.md           # Project documentation
└── ...
```

## Screenshots

![Navbar](public/navbar-screenshot.png)
![Patient Dashboard](public/patient-dashboard.png)
![Cancer Predictor](public/cancer-predictor.png)

## Credits
- Inspired by Stripe's design language
- Built with ❤️ by the MediBlitz team

## License
MIT
