// src/app/api/contact/route.ts
import { NextResponse } from 'next/server';
import { sendClubEmail } from '@/lib/sendClubEmail';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? '').trim();
    const email = String(body?.email ?? '').trim();
    const message = String(body?.message ?? '').trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { status: 'error', error: 'Please fill in your name, email, and message.' },
        { status: 400 }
      );
    }

    const result = await sendClubEmail({
      senderName: name,
      senderEmail: email,
      subject: `[RCTE Website] New contact message from ${name}`,
      textBody: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });

    if (!result.ok) {
      return NextResponse.json({ status: 'error', error: result.error }, { status: 502 });
    }

    return NextResponse.json({ status: 'ok', provider: result.provider });
  } catch (err) {
    console.error('[Contact Form Error]', err);
    return NextResponse.json({ status: 'error', error: 'Invalid request.' }, { status: 400 });
  }
}
