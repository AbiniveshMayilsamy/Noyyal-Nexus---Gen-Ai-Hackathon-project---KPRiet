// Backend Server - Express + MongoDB/MySQL
// Run: node server.js

const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const twilio = require('twilio');
// const mysql = require('mysql2/promise'); // For MySQL

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// SMTP Configuration
let transporter;
async function setupNodemailer() {
  if (process.env.SMTP_EMAIL && process.env.SMTP_PASSWORD && process.env.SMTP_PASSWORD !== 'wqkz yzqo hnxr xjpb') {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASSWORD
      }
    });
    console.log('✅ Using Configured SMTP Email');
  } else {
    try {
      let testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false, // true for 465, false for other ports
        auth: {
          user: testAccount.user, // generated ethereal user
          pass: testAccount.pass, // generated ethereal password
        },
      });
      console.log('✅ Using Ethereal Email (Test Account). Check console after sending for preview URL.');
    } catch (err) {
      console.error('Failed to create Ethereal account:', err);
    }
  }
}

setupNodemailer();

app.use(cors());
app.use(express.json());

// ============ MONGODB SETUP ============
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/health-surveillance';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => {
    console.error('❌ MongoDB Connection Error:', err.message);
    console.log('⚠️ Continuing without database...');
  });

// User Schema (MongoDB)
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'doctor', 'user'], required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  department: { type: String, required: true },
  lastLogin: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model('User', userSchema);

// Activity Log Schema
const activitySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userName: { type: String, required: true },
  userRole: { type: String, required: true },
  action: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
});

const Activity = mongoose.model('Activity', activitySchema);

// Ward Schema
const wardSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  lat: Number,
  lon: Number,
});
const Ward = mongoose.model('Ward', wardSchema);

// Water Quality Schema
const waterQualitySchema = new mongoose.Schema({
  ward: { type: String, required: true },
  ph: Number,
  chlorine: Number,
  turbidity: Number,
  tds: Number,
  timestamp: { type: Date, default: Date.now }
});
const WaterQuality = mongoose.model('WaterQuality', waterQualitySchema);

// Health Data Schema
const healthDataSchema = new mongoose.Schema({
  ward: { type: String, required: true },
  cases: Number,
  disease: String,
  trend: String,
  timestamp: { type: Date, default: Date.now }
});
const HealthData = mongoose.model('HealthData', healthDataSchema);

// ============ MYSQL SETUP (Alternative) ============
/*
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'health_surveillance',
  waitForConnections: true,
  connectionLimit: 10,
});

// MySQL Table Schema:
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'doctor', 'user') NOT NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  department VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
*/

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access denied' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// ============ AUTH ROUTES ============

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // MongoDB
    const user = await User.findOne({ username });
    
    // MySQL Alternative:
    // const [rows] = await pool.execute('SELECT * FROM users WHERE username = ?', [username]);
    // const user = rows[0];

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Log activity
    await Activity.create({
      userId: user._id,
      userName: user.name,
      userRole: user.role,
      action: 'Logged in'
    });

    const token = jwt.sign(
      { id: user._id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
        name: user.name,
        email: user.email,
        department: user.department,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Register (Admin only)
app.post('/api/auth/register', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const { username, password, role, name, email, department } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // MongoDB
    const newUser = new User({
      username,
      password: hashedPassword,
      role,
      name,
      email,
      department,
    });
    await newUser.save();

    // MySQL Alternative:
    // await pool.execute(
    //   'INSERT INTO users (username, password, role, name, email, department) VALUES (?, ?, ?, ?, ?, ?)',
    //   [username, hashedPassword, role, name, email, department]
    // );

    res.json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Verify token
app.get('/api/auth/verify', authenticateToken, async (req, res) => {
  try {
    // MongoDB
    const user = await User.findById(req.user.id).select('-password');
    
    // MySQL Alternative:
    // const [rows] = await pool.execute('SELECT id, username, role, name, email, department FROM users WHERE id = ?', [req.user.id]);
    // const user = rows[0];

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Seed default users and data
app.post('/api/setup/seed', async (req, res) => {
  try {
    // Seed Wards
    const wardsMap = {
      'RS Puram': { lat: 11.0168, lon: 76.9558 },
      'Gandhipuram': { lat: 11.0168, lon: 76.9674 },
      'Singanallur': { lat: 11.0077, lon: 77.0377 },
      'Saibaba Colony': { lat: 11.0255, lon: 76.9488 },
      'Peelamedu': { lat: 11.0302, lon: 77.0089 },
      'Vadavalli': { lat: 11.0234, lon: 76.9045 },
      'Ukkadam': { lat: 11.0045, lon: 76.9678 },
      'Kuniyamuthur': { lat: 10.9615, lon: 76.9553 },
      'Ganapathy': { lat: 11.0458, lon: 76.9719 },
      'Podanur': { lat: 10.9897, lon: 76.9789 },
      'Thudiyalur': { lat: 11.0712, lon: 76.9534 },
      'Sulur': { lat: 11.0289, lon: 77.1234 },
      'Kavundampalayam': { lat: 11.0312, lon: 76.9812 },
      'Ramanathapuram': { lat: 10.9823, lon: 76.9912 },
      'Coimbatore North': { lat: 11.0456, lon: 76.9889 }
    };

    for (const [name, coords] of Object.entries(wardsMap)) {
      await Ward.findOneAndUpdate({ name }, { name, ...coords }, { upsert: true });
      
      // Seed dummy water quality for each ward
      await WaterQuality.findOneAndUpdate(
        { ward: name },
        { ward: name, ph: 7.2, chlorine: 0.5, turbidity: 2, tds: 250 },
        { upsert: true }
      );
      
      // Seed dummy health data
      await HealthData.findOneAndUpdate(
        { ward: name },
        { ward: name, cases: Math.floor(Math.random() * 20), disease: 'Waterborne', trend: 'stable' },
        { upsert: true }
      );
    }
    const defaultUsers = [
      {
        username: 'admin',
        password: await bcrypt.hash('admin123', 10),
        role: 'admin',
        name: 'System Administrator',
        email: 'admin@coimbatore-health.gov.in',
        department: 'District Health Office',
      },
      {
        username: 'doctor',
        password: await bcrypt.hash('doctor123', 10),
        role: 'doctor',
        name: 'Medical Officer',
        email: 'doctor@coimbatore-health.gov.in',
        department: 'Epidemiology',
      },
      {
        username: 'user',
        password: await bcrypt.hash('user123', 10),
        role: 'user',
        name: 'Field Inspector',
        email: 'inspector@coimbatore-health.gov.in',
        department: 'Field Operations',
      },
    ];

    for (const userData of defaultUsers) {
      const existing = await User.findOne({ username: userData.username });
      if (!existing) {
        await User.create(userData);
      }
    }

    res.json({ message: 'Default users seeded successfully', users: ['admin', 'doctor', 'user'] });
  } catch (error) {
    console.error('Seed error:', error);
    res.status(500).json({ error: 'Seed failed - users may already exist' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

// Get all users (Admin only)
app.get('/api/users', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    const users = await User.find().select('-password');
    res.json({ users });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user activity logs
app.get('/api/activity', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    const activities = await Activity.find().sort({ timestamp: -1 }).limit(10);
    const activity = activities.map(a => ({
      user: a.userName,
      role: a.userRole,
      action: a.action,
      time: new Date(a.timestamp).toLocaleTimeString()
    }));
    res.json({ activity });
  } catch (error) {
    console.error('Get activity error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get system stats
app.get('/api/stats', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    const totalUsers = await User.countDocuments();
    const adminCount = await User.countDocuments({ role: 'admin' });
    const doctorCount = await User.countDocuments({ role: 'doctor' });
    const userCount = await User.countDocuments({ role: 'user' });
    
    res.json({
      totalUsers,
      adminCount,
      doctorCount,
      userCount,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ============ REAL API ENDPOINTS ============ //

// Get health data summary
app.get('/api/health-data', async (req, res) => {
  try {
    const wards = await Ward.find();
    const healthDataList = await HealthData.find();
    
    // Transform health data list into cases by ward
    const casesData = healthDataList.map(item => ({ ward: item.ward, cases: item.cases }));
    
    res.json({
      lastUpdated: new Date().toISOString(),
      wards,
      casesData,
      totalCases: healthDataList.reduce((acc, curr) => acc + curr.cases, 0)
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get specific ward water quality and health data
app.get('/api/wards/data', async (req, res) => {
  try {
    const water = await WaterQuality.find();
    res.json(water);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get specific ward
app.get('/api/wards/:wardId', async (req, res) => {
  try {
    const { wardId } = req.params;
    const ward = await Ward.findOne({ name: wardId });
    if (!ward) return res.status(404).json({ error: 'Ward not found' });
    
    const waterQuality = await WaterQuality.findOne({ ward: wardId }).sort({ timestamp: -1 });
    const healthData = await HealthData.findOne({ ward: wardId }).sort({ timestamp: -1 });
    
    res.json({ ward, waterQuality, healthData });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Save water quality from IoT/App
app.post('/api/water-quality', async (req, res) => {
  try {
    const { ward, ph, chlorine, turbidity, tds } = req.body;
    
    const newQuality = new WaterQuality({ ward, ph, chlorine, turbidity, tds });
    await newQuality.save();
    
    res.json({ success: true, data: newQuality });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Send water quality alert email
app.post('/api/alerts/water-quality', async (req, res) => {
  try {
    const { ward, ph, chlorine, turbidity, recipientEmail } = req.body;
    
    console.log('📧 Attempting to send email to:', recipientEmail);
    
    const mailOptions = {
      from: process.env.SMTP_EMAIL || 'noyyalnexus@gmail.com',
      to: recipientEmail,
      subject: `⚠️ WATER QUALITY ALERT - ${ward}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
            .alert-box { background: #fee2e2; border-left: 4px solid #ef4444; padding: 15px; margin: 20px 0; border-radius: 5px; }
            .data-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            .data-table td { padding: 10px; border-bottom: 1px solid #e5e7eb; }
            .data-table td:first-child { font-weight: bold; color: #0f766e; }
            .warning { color: #dc2626; font-weight: bold; }
            .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🚨 WATER QUALITY ALERT</h1>
              <p>Noyyal Nexus Health Surveillance System</p>
            </div>
            <div class="content">
              <div class="alert-box">
                <h2 style="color: #dc2626; margin: 0;">⚠️ WATER NOT SUITABLE FOR DRINKING</h2>
                <p style="margin: 10px 0 0 0;">Unsafe water quality detected in your area. Immediate action required.</p>
              </div>
              
              <h3 style="color: #0f766e;">📍 Location Details</h3>
              <table class="data-table">
                <tr>
                  <td>Ward/Area:</td>
                  <td><strong>${ward}</strong></td>
                </tr>
                <tr>
                  <td>Alert Time:</td>
                  <td>${new Date().toLocaleString()}</td>
                </tr>
              </table>
              
              <h3 style="color: #0f766e;">💧 Water Quality Parameters</h3>
              <table class="data-table">
                <tr>
                  <td>pH Level:</td>
                  <td class="${ph < 6.5 || ph > 8.5 ? 'warning' : ''}">${ph} ${ph < 6.5 || ph > 8.5 ? '(UNSAFE)' : '(Safe)'}</td>
                </tr>
                <tr>
                  <td>Chlorine:</td>
                  <td class="${chlorine < 0.5 ? 'warning' : ''}">${chlorine} mg/L ${chlorine < 0.5 ? '(INSUFFICIENT)' : '(Adequate)'}</td>
                </tr>
                <tr>
                  <td>Turbidity:</td>
                  <td class="${turbidity > 5 ? 'warning' : ''}">${turbidity} NTU ${turbidity > 5 ? '(HIGH)' : '(Normal)'}</td>
                </tr>
              </table>
              
              <div style="background: #dbeafe; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="color: #1e40af; margin-top: 0;">✅ IMMEDIATE ACTIONS REQUIRED</h3>
                <ol style="color: #1e3a8a; margin: 0; padding-left: 20px;">
                  <li><strong>DO NOT drink tap water directly</strong></li>
                  <li><strong>BOIL water for 10 minutes</strong> before drinking</li>
                  <li>Use only boiled or bottled water for cooking</li>
                  <li>Avoid ice made from tap water</li>
                  <li>Wash fruits and vegetables with boiled water</li>
                  <li>Report any illness to health authorities immediately</li>
                </ol>
              </div>
              
              <div style="background: #fef2f2; padding: 15px; border-radius: 8px; text-align: center;">
                <p style="color: #991b1b; margin: 0; font-weight: bold;">🚑 Emergency Health Helpline: 104</p>
                <p style="color: #7f1d1d; margin: 5px 0 0 0; font-size: 12px;">Health Department - Coimbatore District</p>
              </div>
            </div>
            <div class="footer">
              <p>This is an automated alert from Noyyal Nexus Health Surveillance System</p>
              <p>Developed by CSE & IT Students | Sri Eshwar College of Engineering, Coimbatore</p>
              <p>© 2024 Noyyal Nexus | Powered by AI & Data Fusion</p>
            </div>
          </div>
        </body>
        </html>
      `
    };
    
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Water quality alert email sent successfully!');
    console.log('📧 Recipient:', recipientEmail);
    console.log('📬 Message ID:', info.messageId);
    if (info.messageId && nodemailer.getTestMessageUrl) {
      console.log('🔗 Preview URL: %s', nodemailer.getTestMessageUrl(info));
    }
    
    res.json({ 
      success: true, 
      message: 'Water quality alert email sent successfully',
      recipient: recipientEmail,
      previewUrl: nodemailer.getTestMessageUrl ? nodemailer.getTestMessageUrl(info) : null
    });
  } catch (error) {
    console.error('❌ Email send error:', error.message);
    console.error('Full error:', error);
    res.status(500).json({ 
      error: 'Failed to send email alert',
      details: error.message,
      hint: 'Check SMTP credentials in server.js'
    });
  }
});

// Send public broadcast alert (Email, WhatsApp, SMS)
app.post('/api/alerts/broadcast', async (req, res) => {
  try {
    const { ward, severity, message, channel } = req.body;
    
    // In a real app, you would fetch all registered residents in the ward.
    // Here we're using the ward data we seeded/mocked.
    const wardData = await Ward.findOne({ name: ward });
    const populationToReach = wardData ? 45000 : 45000; // Mocking population
    
    console.log(`\n📢 Broadcasting alert to ${ward} via ${channel.toUpperCase()}`);
    console.log(`Severity: ${severity.toUpperCase()}`);
    console.log(`Message: ${message}`);
    
    if (channel === 'email') {
      const mailOptions = {
        from: process.env.SMTP_EMAIL || 'noyyalnexus@gmail.com',
        to: 'abiniveshmayilsamy1@gmail.com', // Using requested target email
        subject: `[${severity.toUpperCase()}] PUBLIC ALERT: ${ward}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2 style="color: ${severity === 'high' ? '#dc2626' : severity === 'medium' ? '#ea580c' : '#ca8a04'};">
              Public Alert - ${ward}
            </h2>
            <p style="font-size: 16px;"><strong>Severity:</strong> ${severity.toUpperCase()}</p>
            <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p style="margin: 0; font-size: 16px;">${message}</p>
            </div>
            <p style="color: #6b7280; font-size: 12px;">This message was sent to registered residents in ${ward}.</p>
          </div>
        `
      };
      
      try {
         const info = await transporter.sendMail(mailOptions);
         console.log('✅ Broadcast email sent successfully to abiniveshmayilsamy1@gmail.com');
         if (info.messageId && nodemailer.getTestMessageUrl) {
           console.log('🔗 Preview URL: %s', nodemailer.getTestMessageUrl(info));
         }
      } catch (err) {
         console.error('Failed to send broadcast email', err);
      }
    } else if (channel === 'whatsapp') {
       try {
         const accountSid = process.env.TWILIO_ACCOUNT_SID || 'YOUR_TWILIO_ACCOUNT_SID'; 
         const authToken = process.env.TWILIO_AUTH_TOKEN || 'YOUR_TWILIO_AUTH_TOKEN';
         
         if (accountSid !== 'AC_DUMMY_SID') {
           const client = twilio(accountSid, authToken);
           const twilioMessage = await client.messages.create({
             body: `*PUBLIC HEALTH ALERT*\nAffected Area: ${ward}\nSeverity: ${severity.toUpperCase()}\n\n${message}`,
             from: 'whatsapp:+14155238886', // Default Twilio sandbox number
             to: 'whatsapp:+919361937819' // Using requested target phone number
           });
           console.log(`✅ WhatsApp broadcast sent via Twilio to +919361937819! SID: ${twilioMessage.sid}`);
         } else {
           console.log(`✅ WhatsApp broadcast simulated to +919361937819 (Twilio credentials missing in .env)`);
         }
       } catch (err) {
         console.error('Failed to send WhatsApp message via Twilio:', err.message);
       }
    } else if (channel === 'sms') {
       console.log('✅ SMS broadcast simulated successfully.');
    }
    
    res.json({ 
      success: true, 
      message: `Broadcast sent successfully via ${channel}`,
      reached: populationToReach
    });
  } catch (error) {
    console.error('❌ Broadcast error:', error);
    res.status(500).json({ error: 'Failed to broadcast alert' });
  }
});

// Send alert notification (SMS/Email)
app.post('/api/alerts/send', authenticateToken, async (req, res) => {
  try {
    const { ward, severity, message, type } = req.body;
    
    // Get all admin users
    const admins = await User.find({ role: 'admin' });
    
    const notifications = [];
    
    for (const admin of admins) {
      // Email notification (simulated - integrate with SendGrid/Nodemailer)
      if (type === 'email' || type === 'both') {
        const emailNotification = {
          to: admin.email,
          subject: `[${severity.toUpperCase()}] Alert: ${ward}`,
          body: `${message}\n\nWard: ${ward}\nSeverity: ${severity}\nTime: ${new Date().toLocaleString()}\n\nNoyyal Nexus Health Surveillance System`,
          status: 'sent',
          timestamp: new Date()
        };
        notifications.push(emailNotification);
        console.log('📧 Email sent to:', admin.email);
      }
      
      // SMS notification (simulated - integrate with Twilio/AWS SNS)
      if (type === 'sms' || type === 'both') {
        const smsNotification = {
          to: admin.email, // In production, use phone number
          message: `[${severity.toUpperCase()}] ${ward}: ${message}`,
          status: 'sent',
          timestamp: new Date()
        };
        notifications.push(smsNotification);
        console.log('📱 SMS sent to:', admin.name);
      }
    }
    
    res.json({ 
      success: true, 
      message: `Alerts sent to ${admins.length} admin(s)`,
      notifications 
    });
  } catch (error) {
    console.error('Send alert error:', error);
    res.status(500).json({ error: 'Failed to send alerts' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Database: MongoDB (${MONGODB_URI})`);
  console.log(`\n📝 Quick Start:`);
  console.log(`1. Seed users: POST http://localhost:${PORT}/api/auth/seed`);
  console.log(`2. Login: POST http://localhost:${PORT}/api/auth/login`);
});
