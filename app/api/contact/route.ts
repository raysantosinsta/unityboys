import { NextRequest, NextResponse } from 'next/server';

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: ContactPayload;

  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const subject =
    typeof body.subject === 'string' ? body.subject.trim() : 'General Inquiry';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2) {
    return NextResponse.json(
      { error: 'Please enter your name.' },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { error: 'Please include a short message (at least 10 characters).' },
      { status: 400 }
    );
  }

  const referenceId = `NMB-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  return NextResponse.json({
    ok: true,
    referenceId,
    submittedAt: new Date().toISOString(),
    summary: {
      name,
      email,
      phone,
      subject,
    },
  });
}
