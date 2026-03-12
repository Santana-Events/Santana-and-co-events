import { NextRequest, NextResponse } from 'next/server';

interface EnquiryData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  eventType?: string;
  eventDate?: string;
  guestCount?: string;
  budgetRange?: string;
  message?: string;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitizeString(str: string): string {
  return str.trim().replace(/<[^>]*>/g, '');
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as EnquiryData;

    // Server-side validation
    const errors: Record<string, string> = {};

    if (!body.firstName?.trim()) {
      errors.firstName = 'First name is required.';
    }
    if (!body.lastName?.trim()) {
      errors.lastName = 'Last name is required.';
    }
    if (!body.email?.trim()) {
      errors.email = 'Email address is required.';
    } else if (!validateEmail(body.email)) {
      errors.email = 'Please provide a valid email address.';
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { success: false, errors, message: 'Please correct the form errors.' },
        { status: 400 }
      );
    }

    // Sanitize all inputs
    const sanitized = {
      firstName: sanitizeString(body.firstName),
      lastName: sanitizeString(body.lastName),
      email: sanitizeString(body.email),
      phone: body.phone ? sanitizeString(body.phone) : '',
      eventType: body.eventType ? sanitizeString(body.eventType) : 'Not specified',
      eventDate: body.eventDate ? sanitizeString(body.eventDate) : 'Not specified',
      guestCount: body.guestCount ? sanitizeString(body.guestCount) : 'Not specified',
      budgetRange: body.budgetRange ? sanitizeString(body.budgetRange) : 'Not specified',
      message: body.message ? sanitizeString(body.message) : '',
      submittedAt: new Date().toISOString(),
    };

    // Log the enquiry to the console (replace with email/DB integration later)
    console.log('\n=================================================');
    console.log('NEW EVENT ENQUIRY — SANTANA & CO. EVENTS');
    console.log('=================================================');
    console.log(`Name:        ${sanitized.firstName} ${sanitized.lastName}`);
    console.log(`Email:       ${sanitized.email}`);
    console.log(`Phone:       ${sanitized.phone || 'Not provided'}`);
    console.log(`Event Type:  ${sanitized.eventType}`);
    console.log(`Event Date:  ${sanitized.eventDate}`);
    console.log(`Guest Count: ${sanitized.guestCount}`);
    console.log(`Budget:      ${sanitized.budgetRange}`);
    console.log(`Message:     ${sanitized.message || 'No message provided'}`);
    console.log(`Submitted:   ${sanitized.submittedAt}`);
    console.log('=================================================\n');

    // TODO: Connect to email service (Resend, SendGrid, Nodemailer, etc.)
    // TODO: Connect to database (Supabase, PlanetScale, MongoDB, etc.)
    // Example: await sendEmail({ to: 'hello@santanacoevents.com', ...sanitized });
    // Example: await db.enquiries.create({ data: sanitized });

    return NextResponse.json(
      {
        success: true,
        message: 'Your enquiry has been received. Our team will be in touch within 24 hours!',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Enquiry API error:', error);
    return NextResponse.json(
      { success: false, message: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}

// Only allow POST
export async function GET() {
  return NextResponse.json({ message: 'Method not allowed.' }, { status: 405 });
}
