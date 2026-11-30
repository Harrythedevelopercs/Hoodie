import { NextRequest, NextResponse } from 'next/server';
import { sendQuoteEmail, QuotePayload } from '@/lib/email';

export async function POST(req: NextRequest) {
  try {
    const body: QuotePayload = await req.json();

    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: 'Name and email are required fields.' },
        { status: 400 }
      );
    }

    // Generate reference ID if not provided
    const quoteId = body.quoteId || `SGC-Q-${Math.floor(10000 + Math.random() * 90000)}`;
    const payload: QuotePayload = {
      ...body,
      quoteId
    };

    // Send email notification via Gmail SMTP
    const info = await sendQuoteEmail(payload);
    console.log('[API/QUOTE] Email sent successfully:', info.messageId);

    return NextResponse.json({
      success: true,
      quoteId,
      message: 'Quote request submitted and email notification delivered.'
    });
  } catch (error: any) {
    console.error('[API/QUOTE] Error processing quote request:', error);
    return NextResponse.json(
      {
        error: error.message || 'Failed to submit quote request.',
        details: process.env.NODE_ENV === 'development' ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}
