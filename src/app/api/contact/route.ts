// src/app/api/contact/route.ts
import { NextResponse } from 'next/server';
import {
  checkRateLimit,
  escapeHtml,
  formatIstTimestamp,
  getClientIp,
  isDuplicateSubmission,
  isValidEmail,
  isValidPhone,
  sanitizeText,
} from '@/lib/formSecurity';
import { RCTE_WEBSITE_URL, sendRcteDualEmails } from '@/lib/resendMailer';

export async function POST(request: Request) {
  console.info('[API /contact] Endpoint reached.');

  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);
    if (!rate.allowed) {
      console.warn('[API /contact] Rate limit exceeded.');
      return NextResponse.json(
        {
          status: 'error',
          error: `Too many requests. Please wait ${rate.retryAfterSec} seconds before trying again.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { status: 'error', error: 'Invalid request payload.' },
        { status: 400 }
      );
    }

    // Honeypot check
    const honeypot = sanitizeText(body.website, 100);
    if (honeypot) {
      console.warn('[API /contact] Honeypot triggered.');
      return NextResponse.json(
        { status: 'error', error: 'Submission rejected.' },
        { status: 400 }
      );
    }

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const phone = sanitizeText(body.phone, 20);
    const subject = sanitizeText(body.subject, 150);
    const message = sanitizeText(body.message, 3000);

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2) fieldErrors.fullName = 'Please enter your full name.';
    if (!isValidEmail(email)) fieldErrors.email = 'Please enter a valid email address.';
    if (!isValidPhone(phone)) fieldErrors.phone = 'Please enter a valid phone number.';
    if (subject.length < 2) fieldErrors.subject = 'Please enter a subject.';
    if (message.length < 10) {
      fieldErrors.message = 'Please enter a message (at least 10 characters).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      console.info('[API /contact] Validation failed.');
      return NextResponse.json(
        { status: 'error', error: 'Please check the highlighted fields.', fieldErrors },
        { status: 400 }
      );
    }

    if (isDuplicateSubmission('contact', [email, subject, message])) {
      console.warn('[API /contact] Duplicate submission prevented.');
      return NextResponse.json(
        {
          status: 'error',
          error: 'This enquiry was already submitted. Please wait a moment before sending again.',
        },
        { status: 409 }
      );
    }

    const submittedAt = formatIstTimestamp();

    const clubSubject = `New Website Enquiry — ${fullName}`;
    const clubText = [
      'New Website Enquiry — Rotaract Club of Thane East',
      '--------------------------------------------------',
      `Visitor Name: ${fullName}`,
      `Email Address: ${email}`,
      `Phone Number: ${phone}`,
      `Subject: ${subject}`,
      `Submitted On: ${submittedAt}`,
      '',
      'Message:',
      message,
    ].join('\n');

    const clubHtml = `
      <div style="font-family: Arial, sans-serif; color: #14252B; max-width: 640px; line-height: 1.6;">
        <h2 style="margin: 0 0 16px; color: #008F9D;">New Website Enquiry</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr><td style="padding: 8px 0; font-weight: bold; width: 150px;">Visitor Name</td><td style="padding: 8px 0;">${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Email Address</td><td style="padding: 8px 0;">${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Phone Number</td><td style="padding: 8px 0;">${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Subject</td><td style="padding: 8px 0;">${escapeHtml(subject)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Submitted On</td><td style="padding: 8px 0;">${escapeHtml(submittedAt)}</td></tr>
        </table>
        <div style="padding: 16px; background: #F2F7F7; border-left: 3px solid #008F9D; border-radius: 6px;">
          <p style="margin: 0 0 6px; font-weight: bold;">Message:</p>
          <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      </div>
    `;

    const visitorSubject = 'Thank You for Contacting Rotaract Club of Thane East';
    const visitorText = [
      `Dear ${fullName},`,
      '',
      'Thank you for contacting the Rotaract Club of Thane East.',
      'We confirm that your enquiry has been received. A member of the RCTE team will review your message and respond soon.',
      '',
      `Subject: ${subject}`,
      `Submitted On: ${submittedAt}`,
      '',
      'Warm regards,',
      'Rotaract Club of Thane East',
      RCTE_WEBSITE_URL,
    ].join('\n');

    const visitorHtml = `
      <div style="font-family: Arial, sans-serif; color: #14252B; max-width: 600px; line-height: 1.6;">
        <h2 style="margin: 0 0 12px; color: #008F9D;">Thank You for Contacting Us</h2>
        <p>Dear ${escapeHtml(fullName)},</p>
        <p>Thank you for reaching out to the <strong>Rotaract Club of Thane East</strong>. We confirm that your enquiry has been received.</p>
        <p>Our team will review your message regarding <strong>${escapeHtml(subject)}</strong> and get back to you soon.</p>
        <p style="margin-top: 24px; font-size: 14px; color: #53666C;">
          Warm regards,<br />
          <strong>Rotaract Club of Thane East</strong><br />
          <a href="${escapeHtml(RCTE_WEBSITE_URL)}" style="color: #008F9D;">${escapeHtml(RCTE_WEBSITE_URL)}</a>
        </p>
      </div>
    `;

    const result = await sendRcteDualEmails({
      routeTag: 'contact',
      visitorEmail: email,
      clubSubject,
      clubHtml,
      clubText,
      visitorSubject,
      visitorHtml,
      visitorText,
    });

    if (!result.ok) {
      return NextResponse.json({ status: 'error', error: result.error }, { status: result.status });
    }

    return NextResponse.json({
      status: 'ok',
      clubEmailDelivered: true,
      visitorAckStatus: result.visitorAckStatus,
      message:
        result.visitorAckStatus === 'sent'
          ? 'Enquiry sent and confirmation emailed.'
          : 'Enquiry delivered to the RCTE team.',
    });
  } catch (err) {
    console.error('[API /contact] Unexpected error.', err instanceof Error ? err.message : 'unknown');
    return NextResponse.json(
      { status: 'error', error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
