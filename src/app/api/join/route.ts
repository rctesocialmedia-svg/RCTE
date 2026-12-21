// src/app/api/join/route.ts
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

const ALLOWED_AREAS = new Set([
  'Community Service',
  'Club Service',
  'Sports',
  'Public Relations and Marketing',
  'Digital Communications',
  'International Service',
  'Professional Development',
  'Event Management',
]);

export async function POST(request: Request) {
  console.info('[API /join] Endpoint reached.');

  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`join:${ip}`, 5, 10 * 60 * 1000);
    if (!rate.allowed) {
      console.warn('[API /join] Rate limit exceeded.');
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
      console.warn('[API /join] Honeypot triggered.');
      return NextResponse.json(
        { status: 'error', error: 'Submission rejected.' },
        { status: 400 }
      );
    }

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const phone = sanitizeText(body.phone, 20);
    const ageRaw = sanitizeText(String(body.age ?? ''), 4);
    const ageNum = Number(ageRaw);
    const collegeOrOrg = sanitizeText(body.collegeOrOrg, 160);
    const occupation = sanitizeText(body.occupation, 160);
    const city = sanitizeText(body.city, 100);
    const motivation = sanitizeText(body.motivation, 3000);
    const consent = body.consent === true;

    const rawAreas: unknown[] = Array.isArray(body.areasOfInterest) ? body.areasOfInterest : [];
    const areasOfInterest = Array.from(
      new Set(
        rawAreas
          .map((a) => sanitizeText(a, 80))
          .filter((a) => ALLOWED_AREAS.has(a))
      )
    );

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2) fieldErrors.fullName = 'Please enter your full name.';
    if (!isValidEmail(email)) fieldErrors.email = 'Please enter a valid email address.';
    if (!isValidPhone(phone)) fieldErrors.phone = 'Please enter a valid phone number.';
    if (!Number.isInteger(ageNum) || ageNum < 15 || ageNum > 99) {
      fieldErrors.age = 'Please enter a valid age (15–99).';
    }
    if (collegeOrOrg.length < 2) {
      fieldErrors.collegeOrOrg = 'Please enter your college or organisation.';
    }
    if (occupation.length < 2) {
      fieldErrors.occupation = 'Please enter your current education or occupation.';
    }
    if (city.length < 2) fieldErrors.city = 'Please enter your city.';
    if (motivation.length < 10) {
      fieldErrors.motivation = 'Please tell us why you want to join (at least 10 characters).';
    }
    if (areasOfInterest.length === 0) {
      fieldErrors.areasOfInterest = 'Please select at least one area of interest.';
    }
    if (!consent) {
      fieldErrors.consent = 'Please confirm that you agree to be contacted by the RCTE team.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      console.info('[API /join] Validation failed.');
      return NextResponse.json(
        { status: 'error', error: 'Please check the highlighted fields.', fieldErrors },
        { status: 400 }
      );
    }

    if (isDuplicateSubmission('join', [email, phone, fullName])) {
      console.warn('[API /join] Duplicate submission prevented.');
      return NextResponse.json(
        {
          status: 'error',
          error: 'Your application was already submitted. Please wait a moment before trying again.',
        },
        { status: 409 }
      );
    }

    const submittedAt = formatIstTimestamp();
    const areasFormatted = areasOfInterest.join(', ');

    const clubSubject = `New Rotaract Membership Application — ${fullName}`;
    const clubText = [
      'New Rotaract Membership Application — Rotaract Club of Thane East',
      '--------------------------------------------------------------------',
      `Full Name: ${fullName}`,
      `Email Address: ${email}`,
      `Phone Number: ${phone}`,
      `Age: ${ageNum}`,
      `College / Organisation: ${collegeOrOrg}`,
      `Current Education / Occupation: ${occupation}`,
      `City: ${city}`,
      `Areas of Interest: ${areasFormatted}`,
      `Contact Consent: Confirmed`,
      `Submitted On: ${submittedAt}`,
      '',
      'Why do you want to join Rotaract?',
      motivation,
    ].join('\n');

    const clubHtml = `
      <div style="font-family: Arial, sans-serif; color: #14252B; max-width: 660px; line-height: 1.6;">
        <h2 style="margin: 0 0 16px; color: #008F9D;">New Rotaract Membership Application</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr><td style="padding: 8px 0; font-weight: bold; width: 220px;">Full Name</td><td style="padding: 8px 0;">${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Email Address</td><td style="padding: 8px 0;">${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Phone Number</td><td style="padding: 8px 0;">${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Age</td><td style="padding: 8px 0;">${ageNum}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">College / Organisation</td><td style="padding: 8px 0;">${escapeHtml(collegeOrOrg)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Education / Occupation</td><td style="padding: 8px 0;">${escapeHtml(occupation)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">City</td><td style="padding: 8px 0;">${escapeHtml(city)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Areas of Interest</td><td style="padding: 8px 0;">${escapeHtml(areasFormatted)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Contact Consent</td><td style="padding: 8px 0;">Confirmed</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Submitted On</td><td style="padding: 8px 0;">${escapeHtml(submittedAt)}</td></tr>
        </table>
        <div style="padding: 16px; background: #F2F7F7; border-left: 3px solid #008F9D; border-radius: 6px;">
          <p style="margin: 0 0 6px; font-weight: bold;">Why do you want to join Rotaract?</p>
          <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(motivation)}</p>
        </div>
      </div>
    `;

    const visitorSubject = 'Your Rotaract Application Has Been Received!';
    const visitorText = [
      `Dear ${fullName},`,
      '',
      'Thank you for your interest in joining the Rotaract Club of Thane East!',
      'We confirm that your membership application has been received.',
      'Our team will review your details and contact you regarding the next steps.',
      '',
      `Submitted On: ${submittedAt}`,
      '',
      'Warm regards,',
      'Rotaract Club of Thane East',
      RCTE_WEBSITE_URL,
    ].join('\n');

    const visitorHtml = `
      <div style="font-family: Arial, sans-serif; color: #14252B; max-width: 600px; line-height: 1.6;">
        <h2 style="margin: 0 0 12px; color: #008F9D;">Application Received</h2>
        <p>Dear ${escapeHtml(fullName)},</p>
        <p>Thank you for your interest in joining the <strong>Rotaract Club of Thane East</strong>. We confirm that your membership application has been received.</p>
        <p>Our team will review your application and contact you regarding the next steps.</p>
        <p style="margin-top: 24px; font-size: 14px; color: #53666C;">
          Warm regards,<br />
          <strong>Rotaract Club of Thane East</strong><br />
          <a href="${escapeHtml(RCTE_WEBSITE_URL)}" style="color: #008F9D;">${escapeHtml(RCTE_WEBSITE_URL)}</a>
        </p>
      </div>
    `;

    const result = await sendRcteDualEmails({
      routeTag: 'join',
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
          ? 'Application received and confirmation emailed.'
          : 'Application delivered to the RCTE team.',
    });
  } catch (err) {
    console.error('[API /join] Unexpected error.', err instanceof Error ? err.message : 'unknown');
    return NextResponse.json(
      { status: 'error', error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
