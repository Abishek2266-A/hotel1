import type { Config, Context } from "@netlify/functions";
import { db } from "../../db/index.js";
import { bookings } from "../../db/schema.js";
import { desc } from "drizzle-orm";
import nodemailer from "nodemailer";

const generateBookingEmailHTML = (booking: {
  id: string; name: string; email: string; phone: string;
  roomType: string; arrivalDate: string; departureDate: string; guests: string; message: string;
}) => `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background-color: #0c0c0c; color: #f3f4f6; margin: 0; padding: 20px; }
        .container { max-width: 600px; margin: 20px auto; background-color: #161616; border: 1px solid rgba(197, 168, 128, 0.25); border-radius: 8px; overflow: hidden; box-shadow: 0 8px 30px rgba(0,0,0,0.5); }
        .header { background-color: #0a0a0a; border-bottom: 2px solid #c5a880; padding: 30px 20px; text-align: center; }
        .header h1 { font-family: Georgia, serif; color: #f3f4f6; margin: 0; font-size: 24px; font-weight: 500; letter-spacing: 0.05em; }
        .header h1 span { color: #c5a880; }
        .header-tag { font-size: 11px; color: #c5a880; text-transform: uppercase; letter-spacing: 0.18em; margin-top: 8px; font-weight: 600; }
        .content { padding: 35px 30px; line-height: 1.6; }
        .receipt-box { background: rgba(197, 168, 128, 0.06); border: 1px solid rgba(197, 168, 128, 0.2); border-radius: 4px; padding: 18px; margin: 25px 0; border-left: 4px solid #c5a880; }
        .receipt-label { font-size: 11px; color: #a0aec0; text-transform: uppercase; letter-spacing: 0.1em; display: block; margin-bottom: 4px; }
        .receipt-value { font-size: 20px; color: #c5a880; font-family: monospace; font-weight: bold; }
        .details-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .details-table td { padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.06); font-size: 14px; }
        .details-table td.label { color: #9ca3af; width: 40%; text-transform: uppercase; font-size: 11px; letter-spacing: 0.08em; }
        .details-table td.value { color: #f3f4f6; font-weight: 500; }
        .message-box { background-color: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); border-radius: 4px; padding: 15px; font-style: italic; font-size: 13px; color: #d1d5db; }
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
          <p>A traveler has submitted a reservation request. Please review and follow up immediately.</p>
          <div class="receipt-box">
            <span class="receipt-label">Booking Reference Code</span>
            <strong class="receipt-value">${booking.id}</strong>
          </div>
          <table class="details-table">
            <tr><td class="label">Guest Name</td><td class="value">${booking.name}</td></tr>
            <tr><td class="label">Phone</td><td class="value">${booking.phone}</td></tr>
            <tr><td class="label">Email</td><td class="value">${booking.email}</td></tr>
            <tr><td class="label">Room</td><td class="value" style="text-transform:capitalize">${booking.roomType.replace("-", " ")}</td></tr>
            <tr><td class="label">Check In</td><td class="value">${booking.arrivalDate}</td></tr>
            <tr><td class="label">Check Out</td><td class="value">${booking.departureDate}</td></tr>
            <tr><td class="label">Guests</td><td class="value">${booking.guests}</td></tr>
          </table>
          ${booking.message ? `<div class="message-box">"${booking.message}"</div>` : ""}
        </div>
        <div class="footer">
          <p>Automated notification from Aura Grand Resort & Spa</p>
          <p>Hotline: <a href="tel:+918608641266">+91 86086 41266</a></p>
        </div>
      </div>
    </body>
  </html>
`;

async function sendNotifications(booking: {
  id: string; name: string; email: string; phone: string;
  roomType: string; arrivalDate: string; departureDate: string; guests: string; message: string;
}) {
  // Email notification
  try {
    const emailUser = Netlify.env.get("EMAIL_USER");
    const emailPass = Netlify.env.get("EMAIL_PASS");

    let transporter: nodemailer.Transporter;
    if (emailUser && emailPass) {
      transporter = nodemailer.createTransport({ service: "gmail", auth: { user: emailUser, pass: emailPass } });
    } else {
      try {
        const testAccount = await nodemailer.createTestAccount();
        transporter = nodemailer.createTransport({
          host: "smtp.ethereal.email", port: 587, secure: false,
          auth: { user: testAccount.user, pass: testAccount.pass },
        });
        console.log("[Email] Mock SMTP active:", testAccount.user);
      } catch {
        console.log("[Email] Falling back to console logger");
        transporter = {
          sendMail: async (opts: nodemailer.SendMailOptions) => {
            console.log(`[OFFLINE EMAIL] to: ${opts.to}\nSubject: ${opts.subject}`);
            return { messageId: "offline" };
          },
        } as unknown as nodemailer.Transporter;
      }
    }

    const info = await transporter.sendMail({
      from: `"${booking.name} via Aura Grand" <${emailUser || "no-reply@auragrand.com"}>`,
      to: "abishekmurugesan1266@gmail.com",
      subject: `[Aura Grand ALERT] New Booking: ${booking.id} - ${booking.name}`,
      html: generateBookingEmailHTML(booking),
    });
    console.log("[Email] Dispatched:", info.messageId);
    const previewUrl = nodemailer.getTestMessageUrl(info as nodemailer.SentMessageInfo);
    if (previewUrl) console.log("[Email] Preview:", previewUrl);
  } catch (err: unknown) {
    console.error("[Email] Failed:", (err as Error).message);
  }

  // WhatsApp notification via Twilio
  const twilioSid = Netlify.env.get("TWILIO_SID");
  const twilioToken = Netlify.env.get("TWILIO_TOKEN");
  const fromNum = Netlify.env.get("TWILIO_WHATSAPP_FROM") || "+14155238886";
  const toNum = Netlify.env.get("TWILIO_WHATSAPP_TO") || "+919843541266";

  const textMessage =
    `*Aura Grand Resort - New Booking Alert*\n\n` +
    `• Reference ID: *${booking.id}*\n` +
    `• Guest: *${booking.name}*\n` +
    `• Phone: ${booking.phone}\n` +
    `• Room: ${booking.roomType.replace("-", " ")}\n` +
    `• Dates: ${booking.arrivalDate} to ${booking.departureDate}\n` +
    `• Guests: ${booking.guests}\n` +
    (booking.message ? `• Notes: "${booking.message}"` : "");

  const hasTwilioCredentials =
    twilioSid && twilioToken &&
    !twilioSid.includes("YOUR_TWILIO") &&
    !twilioToken.includes("YOUR_TWILIO");

  if (hasTwilioCredentials) {
    try {
      const formattedTo = toNum.startsWith("+") ? toNum : `+91${toNum}`;
      const formattedFrom = fromNum.startsWith("+") ? fromNum : `+${fromNum}`;
      const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`, {
        method: "POST",
        headers: {
          Authorization: `Basic ${btoa(`${twilioSid}:${twilioToken}`)}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          From: `whatsapp:${formattedFrom}`,
          To: `whatsapp:${formattedTo}`,
          Body: textMessage,
        }).toString(),
      });
      const data = await res.json() as { sid?: string; message?: string };
      if (data.sid) console.log("[WhatsApp] Sent:", data.sid);
      else console.error("[WhatsApp] Failed:", data.message);
    } catch (err: unknown) {
      console.error("[WhatsApp] Error:", (err as Error).message);
    }
  } else {
    const formattedTo = toNum.startsWith("+") ? toNum : `+91${toNum}`;
    console.log(`[MOCK WHATSAPP] to: whatsapp:${formattedTo}\n${textMessage}`);
  }
}

export default async (req: Request, context: Context) => {
  if (req.method === "GET") {
    const allBookings = await db.select().from(bookings).orderBy(desc(bookings.createdAt));
    return Response.json({ success: true, count: allBookings.length, bookings: allBookings });
  }

  if (req.method === "POST") {
    const body = await req.json() as Record<string, string>;
    const { name, email, phone, roomType, arrivalDate, departureDate, guests, message } = body;

    if (!name || !email || !phone || !arrivalDate || !departureDate) {
      return Response.json(
        { success: false, message: "Required fields missing. Please provide name, email, phone, check-in, and check-out dates." },
        { status: 400 }
      );
    }

    const id = `AGR-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;
    const newBooking = {
      id,
      name,
      email,
      phone,
      roomType: roomType || "pool-villa",
      arrivalDate,
      departureDate,
      guests: guests || "2",
      message: message || "",
    };

    await db.insert(bookings).values(newBooking);
    console.log(`[Database] Booking logged: ${id} for ${name}`);

    context.waitUntil(sendNotifications(newBooking));

    return Response.json(
      { success: true, message: "Direct reservation logged successfully.", booking: newBooking },
      { status: 201 }
    );
  }

  return Response.json({ success: false, message: "Method not allowed" }, { status: 405 });
};

export const config: Config = {
  path: "/api/bookings",
};
