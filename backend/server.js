import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';
import twilio from 'twilio';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Dynamically resolve .env location relative to the server script
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5001;

// Middlewares
app.use(cors());
app.use(express.json());

// Persistent database directories
const DATA_DIR = path.join(__dirname, 'data');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');
const SUBSCRIBERS_FILE = path.join(DATA_DIR, 'subscribers.json');

// Initialize database files on startup
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const initializeFile = (filePath) => {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([], null, 2), 'utf-8');
  }
};

initializeFile(BOOKINGS_FILE);
initializeFile(SUBSCRIBERS_FILE);

// Helper function to read from JSON files safely
const readDatabase = (filePath) => {
  try {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return [];
  }
};

// Helper function to write to JSON files safely
const writeDatabase = (filePath, data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error(`Error writing to ${filePath}:`, error);
    return false;
  }
};

// --- Nodemailer Transporter Setup ---
let transporter;

const setupTransporter = async () => {
  // If user provided environment SMTP values, use those
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    console.log('[Email] Configuring production SMTP credentials from environment...');
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  } else {
    // Zero-config fallback: Set up an automated testing SMTP server on Ethereal
    console.log('[Email] No EMAIL_USER/EMAIL_PASS found in env. Setting up mock Ethereal SMTP...');
    try {
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass
        }
      });
      console.log(`[Email] Mock SMTP active. User: ${testAccount.user}`);
    } catch (err) {
      console.warn('[Email] Failed to set up Ethereal SMTP. Falling back to stdout console logger:', err.message);
      // Fail-safe terminal dump fallback
      transporter = {
        sendMail: async (options) => {
          console.log('\n==================================================');
          console.log(`[OFFLINE EMAIL LOG] to: ${options.to}`);
          console.log(`Subject: ${options.subject}`);
          console.log(`Content:\n${options.text || 'See HTML body'}`);
          console.log('==================================================\n');
          return { messageId: 'offline-console-id', previewUrl: 'Console logs display sent mail.' };
        }
      };
    }
  }
};

// --- Twilio WhatsApp Background Dispatcher ---
const sendWhatsAppNotification = async (booking) => {
  const twilioSid = process.env.TWILIO_SID;
  const twilioToken = process.env.TWILIO_TOKEN;
  const fromNum = process.env.TWILIO_WHATSAPP_FROM || '+14155238886';
  const toNum = process.env.TWILIO_WHATSAPP_TO || '+919843541266';

  // Verify that the environment keys contain actual Twilio credentials
  const hasTwilioCredentials = twilioSid && twilioToken && 
                                !twilioSid.includes('YOUR_TWILIO') && 
                                !twilioToken.includes('YOUR_TWILIO');

  const textMessage = `*Aura Grand Resort - New Booking Alert*\n\n` +
                      `• Reference ID: *${booking.id}*\n` +
                      `• Guest Name: *${booking.name}*\n` +
                      `• Phone: ${booking.phone}\n` +
                      `• Room: ${booking.roomType.replace('-', ' ')}\n` +
                      `• Dates: ${booking.arrivalDate} to ${booking.departureDate}\n` +
                      `• Guests: ${booking.guests} Guests\n` +
                      (booking.message ? `• Notes: "${booking.message}"` : '');

  if (hasTwilioCredentials) {
    console.log('[WhatsApp] Twilio credentials detected. Triggering background WhatsApp alert...');
    try {
      const client = twilio(twilioSid, twilioToken);
      // Format number ensuring leading + is included
      const formattedTo = toNum.startsWith('+') ? toNum : `+91${toNum}`;
      
      const msg = await client.messages.create({
        from: `whatsapp:${fromNum.startsWith('+') ? fromNum : `+${fromNum}`}`,
        to: `whatsapp:${formattedTo}`,
        body: textMessage
      });
      console.log(`[WhatsApp] Background alert successfully sent! SID: ${msg.sid}`);
    } catch (err) {
      console.error('[WhatsApp] Failed to dispatch Twilio WhatsApp alert:', err.message);
    }
  } else {
    // Zero-config logs sandbox fallback
    const formattedTo = toNum.startsWith('+') ? toNum : `+91${toNum}`;
    console.log('\n==================================================');
    console.log(`[MOCK WHATSAPP SANDBOX ALERT] target: whatsapp:${formattedTo}`);
    console.log(`Message:\n${textMessage}`);
    console.log('==================================================\n');
  }
};

// --- Gold-Themed HTML Email Template ---
const generateBookingEmailHTML = (booking) => {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background-color: #0c0c0c; color: #f3f4f6; margin: 0; padding: 20px; }
          .container { max-width: 600px; margin: 20px auto; background-color: #161616; border: 1px solid rgba(197, 168, 128, 0.25); border-radius: 8px; overflow: hidden; box-shadow: 0 8px 30px rgba(0,0,0,0.5); }
          .header { background-color: #0a0a0a; border-bottom: 2px solid #c5a880; padding: 30px 20px; text-align: center; }
          .header h1 { font-family: "Playfair Display", Georgia, serif; color: #f3f4f6; margin: 0; font-size: 24px; font-weight: 500; letter-spacing: 0.05em; }
          .header h1 span { color: #c5a880; }
          .header-tag { font-size: 11px; color: #c5a880; text-transform: uppercase; letter-spacing: 0.18em; margin-top: 8px; font-weight: 600; }
          .content { padding: 35px 30px; line-height: 1.6; }
          .greet-msg { font-size: 15px; color: #e5e7eb; margin-bottom: 25px; }
          .receipt-box { background: rgba(197, 168, 128, 0.06); border: 1px solid rgba(197, 168, 128, 0.2); border-radius: 4px; padding: 18px; margin: 25px 0; border-left: 4px solid #c5a880; }
          .receipt-label { font-size: 11px; color: #a0aec0; text-transform: uppercase; letter-spacing: 0.1em; display: block; margin-bottom: 4px; }
          .receipt-value { font-size: 20px; color: #c5a880; font-family: monospace; font-weight: bold; }
          .details-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          .details-table td { padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.06); font-size: 14px; }
          .details-table td.label { color: #9ca3af; width: 40%; text-transform: uppercase; font-size: 11px; letter-spacing: 0.08em; }
          .details-table td.value { color: #f3f4f6; font-weight: 500; }
          .msg-title { font-size: 11px; color: #a0aec0; text-transform: uppercase; letter-spacing: 0.08em; margin-top: 25px; margin-bottom: 6px; }
          .message-box { background-color: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); border-radius: 4px; padding: 15px; font-style: italic; font-size: 13px; color: #d1d5db; line-height: 1.5; }
          .footer { background-color: #0a0a0a; border-top: 1px solid rgba(255,255,255,0.05); padding: 20px; text-align: center; font-size: 11px; color: #6b7280; }
          .footer a { color: #c5a880; text-decoration: none; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Aura <span>Grand</span> Resort & Spa</h1>
            <div class="header-tag">New Booking Alert</div>
          </div>
          <div class="content">
            <p class="greet-msg">Greetings Administrator,</p>
            <p>A traveler has successfully requested a suite/villa reservation directly on the resort booking application. Please review the details below and follow up immediately.</p>
            
            <div class="receipt-box">
              <span class="receipt-label">Booking Reference Code</span>
              <strong class="receipt-value">${booking.id}</strong>
            </div>

            <table class="details-table">
              <tr>
                <td class="label">Guest Name</td>
                <td class="value">${booking.name}</td>
              </tr>
              <tr>
                <td class="label">Phone Number</td>
                <td class="value"><a href="tel:${booking.phone}" style="color: #c5a880; text-decoration: none;">${booking.phone}</a></td>
              </tr>
              <tr>
                <td class="label">Email Address</td>
                <td class="value"><a href="mailto:${booking.email}" style="color: #c5a880; text-decoration: none;">${booking.email}</a></td>
              </tr>
              <tr>
                <td class="label">Preferred Room</td>
                <td class="value" style="text-transform: capitalize;">${booking.roomType.replace('-', ' ')}</td>
              </tr>
              <tr>
                <td class="label">Check In Date</td>
                <td class="value">${booking.arrivalDate}</td>
              </tr>
              <tr>
                <td class="label">Check Out Date</td>
                <td class="value">${booking.departureDate}</td>
              </tr>
              <tr>
                <td class="label">Guests Count</td>
                <td class="value">${booking.guests} Guests</td>
              </tr>
            </table>

            ${booking.message ? `
              <div class="msg-title">Special Requests & Health Notes</div>
              <div class="message-box">"${booking.message}"</div>
            ` : ''}
          </div>
          <div class="footer">
            <p>This is an automated administrative notification dispatched by Aura Grand Resort & Spa.</p>
            <p>Resort Hotline Support: <a href="tel:+918608641266">+91 86086 41266</a></p>
          </div>
        </div>
      </body>
    </html>
  `;
};

// --- Endpoints ---

// 1. Post a new booking reservation and trigger email & whatsapp alerts
app.post('/api/bookings', async (req, res) => {
  const { name, email, phone, roomType, arrivalDate, departureDate, guests, message } = req.body;

  // Validate presence of essential attributes
  if (!name || !email || !phone || !arrivalDate || !departureDate) {
    return res.status(400).json({
      success: false,
      message: 'Required fields missing. Please provide name, email, phone, check-in, and check-out dates.'
    });
  }

  const bookings = readDatabase(BOOKINGS_FILE);

  // Construct reservation data structure
  const newBooking = {
    id: `AGR-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`,
    name,
    email,
    phone,
    roomType,
    arrivalDate,
    departureDate,
    guests: guests || '2',
    message: message || '',
    createdAt: new Date().toISOString()
  };

  bookings.push(newBooking);
  
  if (writeDatabase(BOOKINGS_FILE, bookings)) {
    console.log(`[Database] Success: Logged booking ${newBooking.id} for ${name}`);
    
    // 1. Trigger Nodemailer async email dispatch to concierge email
    const recipientEmail = 'abishekmurugesan1266@gmail.com';
    const emailSubject = `[Aura Grand ALERT] New Booking Inquiry: ${newBooking.id} - ${name}`;
    
    try {
      const info = await transporter.sendMail({
        from: `"${newBooking.name} via Aura Grand" <${process.env.EMAIL_USER || 'no-reply@auragrand.com'}>`,
        to: recipientEmail,
        subject: emailSubject,
        html: generateBookingEmailHTML(newBooking)
      });
      
      console.log(`[Email] Notification successfully dispatched. MessageId: ${info.messageId}`);
      if (nodemailer.getTestMessageUrl(info)) {
        console.log(`[Email] View sent test email preview here: ${nodemailer.getTestMessageUrl(info)}`);
      }
    } catch (emailErr) {
      console.error('[Email] Failed to dispatch email notification alerts:', emailErr.message);
    }

    // 2. Trigger Twilio WhatsApp background dispatch to +91 98435 41266
    await sendWhatsAppNotification(newBooking);

    return res.status(201).json({
      success: true,
      message: 'Direct reservation logged successfully.',
      booking: newBooking
    });
  } else {
    return res.status(500).json({
      success: false,
      message: 'Failed to write booking details to database.'
    });
  }
});

// 2. Read all bookings (Admin/ concierge check)
app.get('/api/bookings', (req, res) => {
  const bookings = readDatabase(BOOKINGS_FILE);
  res.json({
    success: true,
    count: bookings.length,
    bookings
  });
});

// 3. Post a newsletter subscriber
app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;

  if (!email || !email.includes('@')) {
    return res.status(400).json({
      success: false,
      message: 'Invalid email address provided.'
    });
  }

  const subscribers = readDatabase(SUBSCRIBERS_FILE);

  // Check if subscriber exists already
  const alreadySubscribed = subscribers.some(sub => sub.email.toLowerCase() === email.toLowerCase());
  if (alreadySubscribed) {
    return res.status(200).json({
      success: true,
      message: 'Email address is already on our exclusives newsletter list.'
    });
  }

  const newSubscriber = {
    email: email.toLowerCase(),
    subscribedAt: new Date().toISOString()
  };

  subscribers.push(newSubscriber);

  if (writeDatabase(SUBSCRIBERS_FILE, subscribers)) {
    console.log(`[Database] Success: Subscribed ${email}`);
    return res.status(201).json({
      success: true,
      message: 'Thank you for subscribing to Aura Grand exclusives!'
    });
  } else {
    return res.status(500).json({
      success: false,
      message: 'Failed to write email subscription details.'
    });
  }
});

// --- Static Files Serving (Production Hosting) ---
const FRONTEND_DIST = path.join(__dirname, '..', 'dist');

if (fs.existsSync(FRONTEND_DIST)) {
  console.log(`[Server] Production build detected at: ${FRONTEND_DIST}. Enabling static website serving...`);
  // Serve the React assets statically
  app.use(express.static(FRONTEND_DIST));
  // Wildcard fallback to direct all routes to index.html (supports React Router paths)
  app.get('*', (req, res) => {
    res.sendFile(path.join(FRONTEND_DIST, 'index.html'));
  });
} else {
  console.log(`[Server] No production static build found at ${FRONTEND_DIST}. Running in API-only dev mode.`);
}

// Server boot-up and setup transporter
app.listen(PORT, async () => {
  console.log(`[Server] Aura Grand backend server running on port ${PORT}`);
  await setupTransporter();
});
