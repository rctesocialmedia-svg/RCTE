// src/lib/resendMailer.ts
import { Resend } from 'resend';

export const RCTE_RECIPIENT_EMAIL = process.env.CONTACT_TO_EMAIL || 'rcthaneast@gmail.com';
export const RCTE_WEBSITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://rcte-website.vercel.app';

type DualEmailParams = {
  routeTag: 'contact' | 'join';
  visitorEmail: string;
  clubSubject: string;
  clubHtml: string;
  clubText: string;
  visitorSubject: string;
  visitorHtml: string;
  visitorText: string;
};

type MailerResult =
  | { ok: true; clubEmailId: string; visitorEmailId: string }
  | { ok: false; status: number; error: string };

export async function sendRcteDualEmails(params: DualEmailParams): Promise<MailerResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error(`[API /${params.routeTag}] Missing RESEND_API_KEY environment variable.`);
    return {
      ok: false,
      status: 503,
      error: 'Email service is temporarily unavailable. Please try again later.',
    };
  }

  const fromAddress =
    process.env.RESEND_FROM_EMAIL ||
    process.env.CONTACT_FROM_EMAIL ||
    'Rotaract Club of Thane East <onboarding@resend.dev>';

  const resend = new Resend(apiKey);

  console.info(`[API /${params.routeTag}] Calling Resend API for club notification.`);
  const clubResult = await resend.emails.send({
    from: fromAddress,
    to: [RCTE_RECIPIENT_EMAIL],
    replyTo: params.visitorEmail,
    subject: params.clubSubject,
    html: params.clubHtml,
    text: params.clubText,
  });

  if (clubResult.error || !clubResult.data?.id) {
    console.error(
      `[API /${params.routeTag}] Resend rejected club notification.`,
      JSON.stringify({
        name: clubResult.error?.name,
        message: clubResult.error?.message,
      })
    );
    return {
      ok: false,
      status: 502,
      error: 'Unable to deliver your submission right now. Please try again or email rcthaneast@gmail.com directly.',
    };
  }

  console.info(
    `[API /${params.routeTag}] Resend accepted club notification. id=${clubResult.data.id}`
  );

  console.info(`[API /${params.routeTag}] Calling Resend API for confirmation email.`);
  const visitorResult = await resend.emails.send({
    from: fromAddress,
    to: [params.visitorEmail],
    replyTo: RCTE_RECIPIENT_EMAIL,
    subject: params.visitorSubject,
    html: params.visitorHtml,
    text: params.visitorText,
  });

  if (visitorResult.error || !visitorResult.data?.id) {
    console.error(
      `[API /${params.routeTag}] Resend rejected confirmation email.`,
      JSON.stringify({
        name: visitorResult.error?.name,
        message: visitorResult.error?.message,
      })
    );
    return {
      ok: false,
      status: 502,
      error:
        'Your request could not be confirmed by our email provider. Please check your email address or contact rcthaneast@gmail.com directly.',
    };
  }

  console.info(
    `[API /${params.routeTag}] Resend accepted confirmation email. id=${visitorResult.data.id}`
  );

  return {
    ok: true,
    clubEmailId: clubResult.data.id,
    visitorEmailId: visitorResult.data.id,
  };
}
