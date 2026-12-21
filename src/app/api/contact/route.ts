// src/app/api/contact/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  // TODO: Forward the message to an email service (e.g. SendGrid, Resend)
  // or store it in a database. For now we just acknowledge receipt.
  try {
    const body = await request.json();
    console.log('[Contact Form]', body);
    return NextResponse.json({ status: 'ok' });
  } catch {
    return NextResponse.json({ status: 'error' }, { status: 400 });
  }
}

