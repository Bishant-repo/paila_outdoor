import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createOrder, getOrderByNumber, getOrders } from "@/lib/db";

export const dynamic = "force-dynamic";

const createOrderSchema = z.object({
  customerName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  address: z.string().min(4, "Please enter your street or delivery address"),
  city: z.string().min(2, "Please enter your city"),
  province: z.string().min(2, "Please select your province"),
  notes: z.string().max(600).optional(),
  paymentMethod: z.enum([
    "cod",
    "reservation",
    "esewa_pending",
    "khalti_pending",
  ]),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        slug: z.string().min(1),
        name: z.string().min(1),
        size: z.number().int(),
        color: z.string().min(1),
        quantity: z.number().int().min(1).max(10),
        unitPriceNpr: z.number().int().positive(),
        isConcept: z.boolean(),
      })
    )
    .min(1, "Your cart is empty"),
});

export async function GET(request: NextRequest) {
  try {
    const orderNumber = request.nextUrl.searchParams.get("orderNumber");
    if (orderNumber) {
      const order = getOrderByNumber(orderNumber);
      if (!order) {
        return NextResponse.json({ error: "Order not found" }, { status: 404 });
      }
      return NextResponse.json({ order });
    }
    const orders = getOrders();
    return NextResponse.json({ orders, count: orders.length });
  } catch (error) {
    console.error("GET /api/orders error:", error);
    return NextResponse.json(
      { error: "Unable to load orders" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check your checkout details.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const order = createOrder(parsed.data);
    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json(
      { error: "Could not submit your order right now." },
      { status: 500 }
    );
  }
}
