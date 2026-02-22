# Noyyal Nexus - AI-Based Health Surveillance System

Production-grade React health surveillance system for Coimbatore District to predict water-borne diseases using AI with real-time data integration.

## Features

- Real-time environmental monitoring (Weather, Air Quality, Water Quality)
- Ward-specific data for 15 Coimbatore wards
- AI-powered disease outbreak prediction
- Role-based dashboards (Admin, Doctor, User)
- Google OAuth authentication
- Email/WhatsApp alert system
- Voice-enabled chatbot with Gemini AI
- Interactive map visualization
- IoT sensor feed monitoring

## Tech Stack

- React + Vite
- Tailwind CSS + Framer Motion
- Express.js + MongoDB
- OpenWeatherMap API
- Google Gemini AI
- Nodemailer (SMTP)

## Setup

1. Install dependencies:
```bash
npm install
cd server && npm install
```

2. Configure environment variables:
```bash
# Root .env
VITE_OPENWEATHER_API_KEY=your_key
VITE_GEMINI_API_KEY=your_key

# server/.env
MONGODB_URI=mongodb://localhost:27017/health-surveillance
SMTP_EMAIL=your_email
SMTP_PASSWORD=your_app_password
```

3. Start MongoDB:
```bash
mongod
```

4. Start backend:
```bash
cd server
node server.js
```

5. Start frontend:
```bash
npm run dev
```

## Default Credentials

- Admin: admin / admin123
- Doctor: doctor / doctor123
- User: user / user123

## Developed By

CSE & IT Students, Sri Eshwar College of Engineering, Coimbatore

## License

MIT
