/**
 * Booking form → e-mail to the workshop, sent through the Infomaniak mailbox over SMTP.
 *
 * Settings, in Vercel → Project → Settings → Environment Variables (never in the code):
 *   SMTP_PASS  the password of the mailbox (required; without it the form falls back to mailto)
 *   SMTP_USER  the mailbox that sends, default info@rsdetailing.ch
 *   SMTP_HOST  default mail.infomaniak.com
 *   SMTP_PORT  default 465 (SSL); 587 uses STARTTLS
 *   MAIL_TO    where requests go, default info@rsdetailing.ch
 */
import nodemailer from 'nodemailer';

const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;
/** One line only: no CR/LF can reach a header. */
const line = (v, max) =>
  String(v ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, max);

let transport;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false });
  }
  const {
    SMTP_PASS,
    SMTP_USER = 'info@rsdetailing.ch',
    SMTP_HOST = 'mail.infomaniak.com',
  } = process.env;
  const port = Number(process.env.SMTP_PORT || 465);
  const to = process.env.MAIL_TO || 'info@rsdetailing.ch';
  if (!SMTP_PASS) return res.status(503).json({ ok: false, reason: 'not-configured' });

  const body = typeof req.body === 'string' ? safeJson(req.body) : (req.body ?? {});
  // Bots fill every field; people never see this one.
  if (body.website) return res.status(200).json({ ok: true });

  const name = line(body.name, 120);
  const email = line(body.email, 200);
  const subject = line(body.subject, 200) || `Demande de rendez-vous — ${name}`;
  const text = String(body.text ?? '').slice(0, 8000);
  if (!name || !EMAIL.test(email) || !text)
    return res.status(400).json({ ok: false, reason: 'invalid' });

  transport ??= nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  try {
    await transport.sendMail({
      // Sent by the mailbox itself, so SPF and DKIM pass; replies go to the visitor.
      from: { name: 'RS Detailing — site web', address: SMTP_USER },
      to,
      replyTo: { name, address: email },
      subject,
      text,
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('SMTP send failed:', err?.code, err?.response ?? err?.message);
    return res.status(502).json({ ok: false, reason: 'send-failed' });
  }
}

function safeJson(s) {
  try {
    return JSON.parse(s);
  } catch {
    return {};
  }
}
