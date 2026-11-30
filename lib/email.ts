import nodemailer from 'nodemailer';

// Configure SMTP transporter
const smtpUser = process.env.SMTP_USER || 'harrykennedy.cs@gmail.com';
const smtpPass = process.env.SMTP_PASS || 'ykabxigqbyjhqczv';
const notificationEmail = process.env.NOTIFICATION_EMAIL || 'harrykennedy.cs@gmail.com';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: smtpUser,
    pass: smtpPass
  }
});

export interface QuoteItem {
  id: string;
  productSlug: string;
  title: string;
  size: string;
  quantity: number;
  unitPrice: number;
  totalPrice?: number;
  material?: string;
  printSides?: string;
}

export interface QuotePayload {
  quoteId: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  city?: string;
  state?: string;
  zip?: string;
  address?: string;
  targetDelivery?: string;
  finishes?: string;
  notes?: string;
  includeSwatches?: boolean;
  items: QuoteItem[];
}

export interface ContactPayload {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  subject?: string;
  packagingType?: string;
  quantity?: string;
  message: string;
}

/**
 * Send an official quote notification email to Harry Kennedy & SGC team
 */
export async function sendQuoteEmail(payload: QuotePayload) {
  const { quoteId, name, company, email, phone, city, state, zip, targetDelivery, finishes, notes, includeSwatches, items } = payload;

  const itemsHtml = items.map((item, idx) => `
    <tr style="border-bottom: 1px solid #e2e8f0;">
      <td style="padding: 10px 12px; font-weight: bold; color: #0f172a;">${idx + 1}. ${item.title}</td>
      <td style="padding: 10px 12px; color: #475569;">${item.size || 'Standard'}</td>
      <td style="padding: 10px 12px; color: #475569;">${item.material || 'Standard Corrugated'}</td>
      <td style="padding: 10px 12px; color: #475569;">${item.printSides || 'Outside Only'}</td>
      <td style="padding: 10px 12px; font-weight: bold; text-align: center; color: #0f172a;">${item.quantity} units</td>
      <td style="padding: 10px 12px; text-align: right; color: #0f172a; font-weight: bold;">~$${item.unitPrice ? item.unitPrice.toFixed(2) : '0.00'}/ea</td>
    </tr>
  `).join('');

  const itemsText = items.map((item, idx) => 
    `${idx + 1}. ${item.title} | Size: ${item.size} | Material: ${item.material} | Print: ${item.printSides} | Qty: ${item.quantity} | Est: ~$${item.unitPrice}/ea`
  ).join('\n');

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Quote Request ${quoteId}</title>
    </head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px;">
      <div style="max-width: 650px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
        
        <!-- Header -->
        <div style="background-color: #0F172A; padding: 24px 32px; color: #ffffff;">
          <h1 style="margin: 0 0 6px 0; font-size: 20px; font-weight: 900; letter-spacing: 1px; text-transform: uppercase;">SGC Printing Solutions</h1>
          <p style="margin: 0; font-size: 13px; color: #94a3b8; font-weight: 500;">NEW CUSTOM PACKAGING QUOTE REQUEST</p>
        </div>

        <!-- Banner Info -->
        <div style="background-color: #f1f5f9; padding: 12px 32px; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between;">
          <span style="font-size: 13px; font-weight: bold; color: #0f172a;">QUOTE ID: ${quoteId}</span>
          <span style="font-size: 12px; color: #64748b;">${new Date().toLocaleString()}</span>
        </div>

        <!-- Body Content -->
        <div style="padding: 32px;">
          
          <!-- Client Details -->
          <h2 style="font-size: 14px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; color: #0f172a; margin-top: 0; margin-bottom: 16px; border-bottom: 2px solid #0F172A; padding-bottom: 6px;">
            1. Customer Contact Details
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 13px;">
            <tr>
              <td style="padding: 6px 0; width: 35%; color: #64748b; font-weight: 600;">Customer Name:</td>
              <td style="padding: 6px 0; color: #0f172a; font-weight: bold;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-weight: 600;">Company / Brand:</td>
              <td style="padding: 6px 0; color: #0f172a; font-weight: bold;">${company || 'Not Specified'}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-weight: 600;">Work Email:</td>
              <td style="padding: 6px 0; color: #0f172a; font-weight: bold;"><a href="mailto:${email}" style="color: #0284c7; text-decoration: none;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-weight: 600;">Phone Number:</td>
              <td style="padding: 6px 0; color: #0f172a; font-weight: bold;"><a href="tel:${phone}" style="color: #0284c7; text-decoration: none;">${phone}</a></td>
            </tr>
            ${(city || state || zip) ? `
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-weight: 600;">Freight Destination:</td>
              <td style="padding: 6px 0; color: #0f172a; font-weight: bold;">${[city, state, zip].filter(Boolean).join(', ')}</td>
            </tr>` : ''}
            ${targetDelivery ? `
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-weight: 600;">Target Timeline:</td>
              <td style="padding: 6px 0; color: #0f172a; font-weight: bold;">${targetDelivery}</td>
            </tr>` : ''}
            ${finishes ? `
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-weight: 600;">Requested Finish:</td>
              <td style="padding: 6px 0; color: #0f172a; font-weight: bold;">${finishes}</td>
            </tr>` : ''}
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-weight: 600;">Sample Swatches:</td>
              <td style="padding: 6px 0; color: ${includeSwatches ? '#16a34a' : '#64748b'}; font-weight: bold;">${includeSwatches ? 'YES (Requested Material Swatches)' : 'No'}</td>
            </tr>
          </table>

          <!-- Requested Items -->
          <h2 style="font-size: 14px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; color: #0f172a; margin-top: 24px; margin-bottom: 16px; border-bottom: 2px solid #0F172A; padding-bottom: 6px;">
            2. Selected Packaging Items (${items.length})
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 12px; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px;">
            <thead>
              <tr style="background-color: #f8fafc; border-bottom: 2px solid #e2e8f0; text-align: left; font-size: 11px; text-transform: uppercase; color: #64748b;">
                <th style="padding: 10px 12px;">Product</th>
                <th style="padding: 10px 12px;">Dimensions</th>
                <th style="padding: 10px 12px;">Material</th>
                <th style="padding: 10px 12px;">Print</th>
                <th style="padding: 10px 12px; text-align: center;">Qty</th>
                <th style="padding: 10px 12px; text-align: right;">Est. Unit</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml || '<tr><td colspan="6" style="padding: 16px; text-align: center; color: #64748b;">No individual products specified - General custom packaging inquiry.</td></tr>'}
            </tbody>
          </table>

          <!-- Notes -->
          ${notes ? `
          <h2 style="font-size: 14px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; color: #0f172a; margin-top: 24px; margin-bottom: 12px; border-bottom: 2px solid #0F172A; padding-bottom: 6px;">
            3. Project Specifications & Notes
          </h2>
          <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; font-size: 13px; color: #334155; line-height: 1.5;">
            ${notes.replace(/\n/g, '<br/>')}
          </div>
          ` : ''}

          <!-- Direct Reply Callout -->
          <div style="margin-top: 32px; padding: 16px; background-color: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; text-align: center;">
            <p style="margin: 0 0 8px 0; font-size: 13px; font-weight: bold; color: #1e40af;">Reply directly to this email to respond to ${name}</p>
            <a href="mailto:${email}?subject=SGC%20Printing%20Solutions%20-%20Quote%20${quoteId}" style="display: inline-block; background-color: #0F172A; color: #ffffff; text-decoration: none; font-size: 12px; font-weight: 800; text-transform: uppercase; padding: 10px 20px; border-radius: 20px;">
              Email ${name} Directly
            </a>
          </div>

        </div>

        <!-- Footer -->
        <div style="background-color: #f8fafc; padding: 16px 32px; border-top: 1px solid #e2e8f0; font-size: 11px; color: #94a3b8; text-align: center;">
          SGC Printing Solutions • Direct Engineering Line: +1 (571) 518-4134 • Automated Pre-Press Gateway
        </div>

      </div>
    </body>
    </html>
  `;

  const text = `
NEW SGC PRINTING SOLUTIONS QUOTE REQUEST
Quote Reference ID: ${quoteId}
Date: ${new Date().toLocaleString()}

1. CUSTOMER CONTACT
Name: ${name}
Company: ${company || 'N/A'}
Email: ${email}
Phone: ${phone}
Destination: ${[city, state, zip].filter(Boolean).join(', ') || 'N/A'}
Target Delivery: ${targetDelivery || 'Flexible'}
Requested Finish: ${finishes || 'Standard'}
Sample Swatches: ${includeSwatches ? 'YES' : 'No'}

2. SELECTED ITEMS:
${itemsText || 'General packaging quote inquiry.'}

3. NOTES / SPECIFICATIONS:
${notes || 'None provided'}
  `.trim();

  return transporter.sendMail({
    from: `"SGC Quote Gateway" <${smtpUser}>`,
    to: notificationEmail,
    replyTo: email,
    subject: `[NEW QUOTE REQUEST] ${quoteId} - ${name} (${company || 'New Customer'})`,
    text,
    html
  });
}

/**
 * Send contact form submission email
 */
export async function sendContactEmail(payload: ContactPayload) {
  const { name, company, email, phone, subject, packagingType, quantity, message } = payload;

  const html = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"></head>
    <body style="font-family: sans-serif; background-color: #f8fafc; padding: 20px;">
      <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden;">
        <div style="background: #0F172A; color: white; padding: 20px 24px;">
          <h2 style="margin: 0; text-transform: uppercase; font-size: 18px;">SGC Printing Solutions</h2>
          <p style="margin: 4px 0 0; color: #94a3b8; font-size: 12px;">NEW CUSTOMER INQUIRY</p>
        </div>
        <div style="padding: 24px;">
          <h3 style="margin-top: 0; color: #0F172A;">From: ${name} ${company ? `(${company})` : ''}</h3>
          <p style="font-size: 13px; color: #475569;">
            <strong>Email:</strong> <a href="mailto:${email}">${email}</a><br/>
            <strong>Phone:</strong> ${phone || 'Not provided'}<br/>
            ${packagingType ? `<strong>Packaging Type:</strong> ${packagingType}<br/>` : ''}
            ${quantity ? `<strong>Target Volume:</strong> ${quantity}<br/>` : ''}
            <strong>Subject:</strong> ${subject || 'General Inquiry'}
          </p>
          <div style="margin-top: 16px; padding: 16px; background: #f8fafc; border-radius: 8px; font-size: 13px; color: #1e293b; line-height: 1.6;">
            <strong>Message:</strong><br/>
            ${message.replace(/\n/g, '<br/>')}
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  return transporter.sendMail({
    from: `"SGC Contact Form" <${smtpUser}>`,
    to: notificationEmail,
    replyTo: email,
    subject: `[INQUIRY] ${subject || 'New Contact Request'} - ${name}`,
    text: `New contact inquiry from ${name} (${email}, ${phone || 'no phone'}). Message: ${message}`,
    html
  });
}
