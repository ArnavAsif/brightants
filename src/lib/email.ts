import nodemailer from 'nodemailer'
import { getSiteSettingsMap } from '@/lib/db'
import { escapeHtml } from '@/lib/sanitize'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

interface InquiryEmailData {
  name: string
  email: string
  company: string
  message: string
}

async function getBrandEmailConfig() {
  const settings = await getSiteSettingsMap().catch(() => ({} as Record<string, string>))
  const siteName = settings.site_name?.trim() || 'BrightAnts'
  const siteEmail = settings.site_email?.trim() || 'hello@brightants.com'
  return {
    siteName,
    siteEmail,
    adminEmail: process.env.ADMIN_EMAIL_NOTIFY || siteEmail,
    fromAddress: process.env.SMTP_FROM || `${siteName} <${siteEmail}>`,
  }
}

export async function sendInquiryNotification(data: InquiryEmailData) {
  const { siteName, adminEmail, fromAddress } = await getBrandEmailConfig()
  const safeName = escapeHtml(data.name)
  const safeEmail = escapeHtml(data.email)
  const safeCompany = escapeHtml(data.company || '')
  const safeMessageHtml = escapeHtml(data.message).replace(/\n/g, '<br>')
  const safeSiteName = escapeHtml(siteName)

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #F5F4EF; margin: 0; padding: 40px 20px; }
    .container { max-width: 560px; margin: 0 auto; background: #FEFEFE; border-radius: 8px; overflow: hidden; }
    .header { background: #111110; padding: 32px; }
    .logo { color: #4A7DE8; font-size: 20px; font-weight: 700; letter-spacing: -0.02em; }
    .body { padding: 40px 32px; }
    .label { font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #8A8880; margin-bottom: 6px; }
    .value { font-size: 15px; color: #0F0F0E; margin-bottom: 24px; line-height: 1.5; }
    .message-box { background: #F5F4EF; border-radius: 6px; padding: 16px 20px; margin-bottom: 24px; }
    .message-text { font-size: 15px; color: #3A3A36; line-height: 1.7; }
    .footer { padding: 24px 32px; border-top: 1px solid #E0DED7; font-size: 12px; color: #8A8880; }
    .cta { display: inline-block; background: #1A56C8; color: #ffffff; font-size: 13px; font-weight: 600; padding: 10px 20px; border-radius: 4px; text-decoration: none; margin-top: 8px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">${safeSiteName}</div>
    </div>
    <div class="body">
      <h2 style="font-size: 22px; font-weight: 600; color: #0F0F0E; margin: 0 0 8px; letter-spacing: -0.02em;">New Inquiry</h2>
      <p style="color: #8A8880; font-size: 14px; margin: 0 0 32px;">A new contact form submission has been received.</p>

      <div class="label">Name</div>
      <div class="value">${safeName}</div>

      <div class="label">Email</div>
      <div class="value"><a href="mailto:${encodeURIComponent(data.email)}" style="color: #0F0F0E;">${safeEmail}</a></div>

      ${safeCompany ? `<div class="label">Company</div><div class="value">${safeCompany}</div>` : ''}

      <div class="label">Message</div>
      <div class="message-box">
        <div class="message-text">${safeMessageHtml}</div>
      </div>

      <a href="${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/admin/inquiries" class="cta">
        View in Dashboard →
      </a>
    </div>
    <div class="footer">
      This notification was sent automatically by ${safeSiteName} CMS. Do not reply to this email.
    </div>
  </div>
</body>
</html>
  `

  await transporter.sendMail({
    from: fromAddress,
    to: adminEmail,
    subject: `New inquiry from ${data.name}${data.company ? ` (${data.company})` : ''}`,
    html,
    text: `New inquiry from ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || 'N/A'}\n\nMessage:\n${data.message}`,
  })
}

export async function sendConfirmationEmail(data: InquiryEmailData) {
  const { siteName, siteEmail, fromAddress } = await getBrandEmailConfig()
  const safeFirstName = escapeHtml(data.name.split(' ')[0] || data.name)
  const safeSiteName = escapeHtml(siteName)
  const safeSiteEmail = escapeHtml(siteEmail)

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #F5F4EF; margin: 0; padding: 40px 20px; }
    .container { max-width: 560px; margin: 0 auto; background: #FEFEFE; border-radius: 8px; overflow: hidden; }
    .header { background: #111110; padding: 32px; }
    .logo { color: #4A7DE8; font-size: 20px; font-weight: 700; letter-spacing: -0.02em; }
    .body { padding: 40px 32px; }
    .footer { padding: 24px 32px; border-top: 1px solid #E0DED7; font-size: 12px; color: #8A8880; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">${safeSiteName}</div>
    </div>
    <div class="body">
      <h2 style="font-size: 22px; font-weight: 600; color: #0F0F0E; margin: 0 0 16px; letter-spacing: -0.02em;">
        Thanks, ${safeFirstName}.
      </h2>
      <p style="color: #3A3A36; font-size: 15px; line-height: 1.7; margin: 0 0 16px;">
        We've received your message and will get back to you instantly.
      </p>
      <p style="color: #3A3A36; font-size: 15px; line-height: 1.7; margin: 0 0 32px;">
        In the meantime, feel free to explore our <a href="${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/blog" style="color: #0F0F0E;">blog</a> or learn more about <a href="${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/services" style="color: #0F0F0E;">what we do</a>.
      </p>
      <p style="color: #8A8880; font-size: 13px;">
        — The ${safeSiteName} Team
      </p>
    </div>
    <div class="footer">
      ${safeSiteName} · ${safeSiteEmail}
    </div>
  </div>
</body>
</html>
  `

  await transporter.sendMail({
    from: fromAddress,
    to: data.email,
    subject: `We got your message — ${siteName}`,
    html,
    text: `Thanks ${data.name.split(' ')[0]},\n\nWe received your message and will get back to you instantly.\n\n— The ${siteName} Team`,
  })
}
