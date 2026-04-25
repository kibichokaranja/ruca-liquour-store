import { NextResponse } from "next/server";

const PHONE = "0742949356";
const LOCATION = "Tsavo Apartments - Sunset Phase 2, Shop No: G001";

export async function POST(request: Request) {
  const body = (await request.json()) as { message?: string };
  const message = (body.message ?? "").toLowerCase();

  let reply =
    "I can help with drink suggestions, delivery intake, location, and payment support.";

  if (message.includes("location")) {
    reply = `Our store is at ${LOCATION}.`;
  } else if (message.includes("deliver") || message.includes("order")) {
    reply =
      "For delivery, share your name, area, and items. For faster service call or WhatsApp 0742949356.";
  } else if (message.includes("pay") || message.includes("card")) {
    reply = "Yes, we accept bank cards in Kenya, including Visa and Mastercard.";
  } else if (message.includes("recommend") || message.includes("budget")) {
    reply =
      "Tell me your budget and preferred taste (sweet, dry, strong, smooth), and I will suggest options.";
  } else if (message.includes("call") || message.includes("whatsapp")) {
    reply = `Please call or WhatsApp ${PHONE} for direct assistance.`;
  }

  return NextResponse.json({ reply });
}
