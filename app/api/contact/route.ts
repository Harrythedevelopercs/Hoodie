import { NextRequest, NextResponse } from 'next/server';
import { sendContactEmail, ContactPayload } from '@/lib/email';

export async function POST(req: NextRequest) {
  try {
    const body: ContactPayload = await req.json();

    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    const info = await sendContactEmail(body);
    console.log('[API/CONTACT] Email sent successfully:', info.messageId);

    return NextResponse.json({
      success: true,
      message: 'Your inquiry has been received. Our team will contact you shortly.'
    });
  } catch (error: any) {
    console.error('[API/CONTACT] Error processing contact form:', error);
    return NextResponse.json(
      {
        error: error.message || 'Failed to submit inquiry.'
      },
      { status: 500 }
    );
  }
}
