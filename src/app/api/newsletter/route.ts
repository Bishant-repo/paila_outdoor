import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { addNewsletterSubscriber, getNewsletterSubscribers } from "@/lib/db";

export const dynamic = "force-dynamic";

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

export async function GET() {
  try {
    const subscribers = getNewsletterSubscribers();
    return NextResponse.json({ subscribers, count: subscribers.length });
  } catch (error) {
    console.error("GET /api/newsletter error:", error);
    return NextResponse.json(
      { error: "Unable to load subscribers." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const result = addNewsletterSubscriber(parsed.data.email);
    return NextResponse.json(
      {
        subscriber: result.subscriber,
        alreadySubscribed: result.alreadySubscribed,
        message: result.alreadySubscribed
          ? "You are already on the PAILA dispatch list."
          : "Welcome to PAILA. You will receive first notice on collection drops and trail notes.",
      },
      { status: result.alreadySubscribed ? 200 : 201 }
    );
  } catch (error) {
    console.error("POST /api/newsletter error:", error);
    return NextResponse.json(
      { error: "Unable to complete subscription right now." },
      { status: 500 }
    );
  }
}
