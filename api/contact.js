// Vercel serverless function: verifies the sender's email with a code, then mails you.
import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
const hits = new Map(); // basic rate limit (per server instance)
const limited = (key, max) => {
  const now = Date.now(), list = (hits.get(key) || []).filter(t => now - t < 600000);
  list.push(now); hits.set(key, list); return list.length > max;
};
export default async function handler(req, res) {
  const say = (status, message, extra = {}) => res.status(status).json({ message, ...extra });
  if (req.method !== 'POST') return say(405, 'Method not allowed.');
  const { GMAIL_USER, GMAIL_APP_PASSWORD, OTP_SECRET } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !OTP_SECRET) return say(500, 'Contact form is not set up yet.');
  const b = req.body || {};
  const text = (v, n) => String(v || '').trim().slice(0, n);
  const email = text(b.email, 120).toLowerCase(), name = text(b.name, 80).replace(/[\r\n]+/g, ' '), message = text(b.message, 3000);
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[a-z]{2,}$/.test(email)) return say(400, 'Enter a valid email address.');
  const sign = (code, exp) => crypto.createHmac('sha256', OTP_SECRET).update(`${email}|${code}|${exp}`).digest('hex');
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0];
  const mail = nodemailer.createTransport({ service: 'gmail', auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD.replace(/\s/g, '') } });
  try {
    if (b.website) return say(400, 'Request rejected.'); // honeypot for bots
    if (b.action === 'code') {
      if (limited('s' + ip, 5) || limited('s' + email, 3)) return say(429, 'Too many requests. Try again in 10 minutes.');
      const code = String(crypto.randomInt(100000, 1000000)), exp = Date.now() + 600000;
      await mail.sendMail({ from: `"Yashraj Portfolio" <${GMAIL_USER}>`, to: email, subject: 'Your verification code',
        text: `Your code is ${code}. It expires in 10 minutes. If you did not ask for it, ignore this email.` });
      return say(200, 'Code sent. Check your inbox and spam folder.', { token: `${exp}.${sign(code, exp)}` });
    }
    if (limited('v' + email, 5)) return say(429, 'Too many attempts. Try again in 10 minutes.');
    const [exp, sig] = String(b.token || '').split('.');
    const want = sign(text(b.code, 6), exp);
    if (!(Date.now() < Number(exp)) || sig?.length !== want.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want)))
      return say(400, 'Wrong or expired code.');
    if (!name || !message) return say(400, 'Enter your name and message.');
    await mail.sendMail({ from: `"Portfolio contact" <${GMAIL_USER}>`, to: GMAIL_USER, replyTo: email,
      subject: `Portfolio message from ${name}`, text: `Name: ${name}\nVerified email: ${email}\n\n${message}` });
    return say(200, 'Message sent. Thank you.');
  } catch (e) {
    console.error(e);
    return say(500, e.code === 'EAUTH' ? 'Gmail login failed. Site owner: check GMAIL_USER and GMAIL_APP_PASSWORD.' : `Could not send (${e.code || 'server error'}). Please email me directly.`);
  }
}
