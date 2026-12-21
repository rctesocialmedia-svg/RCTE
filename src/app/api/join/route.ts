// src/app/api/join/route.ts
import { NextResponse } from 'next/server';
import { sendClubEmail } from '@/lib/sendClubEmail';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? '').trim();
    const email = String(body?.email ?? '').trim();
    const phone = String(body?.phone ?? '').trim();
    const motivation = String(body?.motivation ?? '').trim();
    const avenues = Array.isArray(body?.avenues)
      ? body.avenues.map((a: unknown) => String(a).trim()).filter(Boolean)
      : [];

    if (!name || !email) {
      return NextResponse.json(
        { status: 'error', error: 'Please provide your full name and email address.' },
        { status: 400 }
      );
    }

    const avenuesText = avenues.length > 0 ? avenues.join(', ') : 'None selected';
    const textBody = [
      `New Membership Application — Rotaract Club of Thane East`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || 'Not provided'}`,
      `Avenues of Interest: ${avenuesText}`,
      ``,
      `Motivation:`,
      motivation || 'Not provided',
    ].join('\n');

    const result = await sendClubEmail({
      senderName: name,
      senderEmail: email,
      subject: `[RCTE Join Us] New membership application from ${name}`,
      textBody,
      extraFields: {
        phone: phone || 'Not provided',
        avenues: avenuesText,
      },
    });

    if (!result.ok) {
      return NextResponse.json({ status: 'error', error: result.error }, { status: 502 });
    }

    return NextResponse.json({ status: 'ok', provider: result.provider });
  } catch (err) {
    console.error('[Join Form Error]', err);
    return NextResponse.json({ status: 'error', error: 'Invalid request.' }, { status: 400 });
  }
}
