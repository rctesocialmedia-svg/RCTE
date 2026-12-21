// src/lib/sendClubEmail.ts
import { clubData } from '@/data/clubData';

export type ClubEmailPayload = {
  senderName: string;
  senderEmail: string;
  subject: string;
  textBody: string;
  extraFields?: Record<string, string>;
};

export type ClubEmailResult =
  | { ok: true; provider: 'resend' | 'web3forms' | 'formsubmit' }
  | { ok: false; error: string };

/**
 * Sends a club form submission using Resend, Web3Forms, or FormSubmit.
 */
export async function sendClubEmail(payload: ClubEmailPayload): Promise<ClubEmailResult> {
  const toEmail = process.env.CONTACT_TO_EMAIL || clubData.contact.email;

  if (process.env.RESEND_API_KEY) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || 'RCTE Website <onboarding@resend.dev>',
        to: [toEmail],
        reply_to: payload.senderEmail,
        subject: payload.subject,
        text: payload.textBody,
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error('[Club Email][Resend Error]', detail);
      return { ok: false, error: 'Failed to send email via Resend.' };
    }

    return { ok: true, provider: 'resend' };
  }

  if (process.env.WEB3FORMS_ACCESS_KEY) {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: process.env.WEB3FORMS_ACCESS_KEY,
        name: payload.senderName,
        email: payload.senderEmail,
        subject: payload.subject,
        message: payload.textBody,
        from_name: 'RCTE Website',
        ...payload.extraFields,
      }),
    });

    const data = await res.json();
    if (!res.ok || !data?.success) {
      console.error('[Club Email][Web3Forms Error]', data);
      return { ok: false, error: 'Failed to send email via Web3Forms.' };
    }

    return { ok: true, provider: 'web3forms' };
  }

  const formSubmitRes = await fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(toEmail)}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.senderName,
        email: payload.senderEmail,
        _replyto: payload.senderEmail,
        _subject: payload.subject,
        _template: 'table',
        ...payload.extraFields,
        message: payload.textBody,
      }),
    }
  );

  if (!formSubmitRes.ok) {
    const detail = await formSubmitRes.text();
    console.error('[Club Email][FormSubmit Error]', detail);
    return {
      ok: false,
      error: 'Email delivery is not configured yet. Please email us directly.',
    };
  }

  return { ok: true, provider: 'formsubmit' };
}
