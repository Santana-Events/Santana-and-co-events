import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Log the enquiry (replace with email/DB integration)
    console.log("New enquiry received:", {
      timestamp: new Date().toISOString(),
      ...body,
    });

    return NextResponse.json(
      { success: true, message: "Enquiry received." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to process enquiry." },
      { status: 500 }
    );
  }
}
