import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { addContactMessage, getContactMessages } from "@/lib/db";

export const dynamic = "force-dynamic";

const contactSchema = z.object({
  name: z.string().min(2, "Please provide your name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().max(30).optional(),
  subject: z.string().min(2, "Please select or enter a subject."),
  message: z.string().min(10, "Please share a few more details (at least 10 characters)."),
});

export async function GET() {
  try {
    const messages = getContactMessages();
    return NextResponse.json({ messages, count: messages.length });
  } catch (error) {
    console.error("GET /api/contact error:", error);
    return NextResponse.json(
      { error: "Unable to load messages." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check your inquiry fields.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const saved = addContactMessage(parsed.data);
    return NextResponse.json(
      {
        message: saved,
        confirmation:
          "Thank you for reaching out to PAILA. Our Kathmandu studio team has received your inquiry.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { error: "Unable to submit your message right now." },
      { status: 500 }
    );
  }
}
