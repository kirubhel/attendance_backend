import { Resend } from 'resend';

if (!process.env.RESEND_API_KEY) {
  console.warn('RESEND_API_KEY not set. Email functionality will be disabled.');
}

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function sendQRCodeEmail(
  email: string,
  studentName: string,
  qrCodeDataURL: string
): Promise<void> {
  if (!resend) {
    console.log('Email service not configured. Would send QR code to:', email);
    return;
  }

  try {
    // Convert data URL to buffer
    const base64Data = qrCodeDataURL.split(',')[1];
    const buffer = Buffer.from(base64Data, 'base64');

    await resend.emails.send({
      from: process.env.EMAIL_FROM || 'onboarding@resend.dev',
      to: email,
      subject: 'Your QR Code for Attendance',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>Welcome to Nardi System, ${studentName}!</h2>
          <p>Your QR code for attendance has been generated. Please find it attached below.</p>
          <p>You can use this QR code to check in and check out of classes.</p>
          <p>Keep this QR code safe and do not share it with others.</p>
          <br/>
          <p>Best regards,<br/>Nardi System</p>
        </div>
      `,
      attachments: [
        {
          filename: `qr-code-${studentName.replace(/\s+/g, '-')}.png`,
          content: buffer,
        },
      ],
    });
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('Failed to send email');
  }
}

export async function sendWarningEmail(email: string, studentName: string, daysAbsent: number): Promise<void> {
  if (!resend) {
    console.log('Email service not configured. Would send warning to:', email);
    return;
  }

  try {
    await resend.emails.send({
      from: process.env.EMAIL_FROM || 'onboarding@resend.dev',
      to: email,
      subject: 'Attendance Warning',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>Attendance Warning</h2>
          <p>Dear ${studentName},</p>
          <p>You have been absent for ${daysAbsent} consecutive days.</p>
          <p>Please ensure you attend classes regularly. Continued absence may result in being blocked from the system.</p>
          <br/>
          <p>Best regards,<br/>Nardi System</p>
        </div>
      `,
    });
  } catch (error) {
    console.error('Error sending warning email:', error);
    throw new Error('Failed to send warning email');
  }
}

export async function sendBlockEmail(email: string, studentName: string): Promise<void> {
  if (!resend) {
    console.log('Email service not configured. Would send block notification to:', email);
    return;
  }

  try {
    await resend.emails.send({
      from: process.env.EMAIL_FROM || 'onboarding@resend.dev',
      to: email,
      subject: 'Account Blocked - Attendance Violation',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>Account Blocked</h2>
          <p>Dear ${studentName},</p>
          <p>Your account has been blocked due to excessive absences (4 or more days).</p>
          <p>Please contact the administrator to restore your access.</p>
          <br/>
          <p>Best regards,<br/>Nardi System</p>
        </div>
      `,
    });
  } catch (error) {
    console.error('Error sending block email:', error);
    throw new Error('Failed to send block email');
  }
}

