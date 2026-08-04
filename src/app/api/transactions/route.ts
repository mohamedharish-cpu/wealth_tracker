import { NextResponse } from 'next/server';
import { db } from '@/db';
import { transactions } from '@/db/schema';

export async function POST(request: Request) {
  try {
    let body: any = {};
    try {
      body = await request.json();
    } catch {
      const text = await request.text();
      body = { notificationText: text };
    }

    const notificationText = body?.notificationText || body?.text || JSON.stringify(body) || "UPI Transaction";

    // 1. Robust Amount Extraction
    const amountMatch = notificationText.match(/(?:[₹]|Rs\.?|INR)\s*([0-9,]+(\.\d+)?)/i);
    let amount = 0;
    
    if (amountMatch && amountMatch[1]) {
      amount = parseFloat(amountMatch[1].replace(/,/g, ''));
    } else {
      const fallbackMatch = notificationText.match(/\b([0-9]+(\.\d+)?)\b/);
      amount = fallbackMatch ? parseFloat(fallbackMatch[1]) : 1;
    }

    const isReceived = /received|from|credited/i.test(notificationText);
    if (!isReceived && /paid|sent|debited/i.test(notificationText)) {
      amount = -Math.abs(amount);
    } else {
      amount = Math.abs(amount);
    }

    // 2. App Detection
    let icon = "upi";
    if (/gpay|google pay/i.test(notificationText)) {
      icon = "gpay";
    } else if (/phonepe/i.test(notificationText)) {
      icon = "phonepe";
    } else if (/paytm/i.test(notificationText)) {
      icon = "paytm";
    }

    // 3. Smart Name Extraction (Ignores app names like PhonePe, GPay, etc.)
    let name = "UPI Payment";
    const fromMatch = notificationText.match(/(?:from|by)\s+([a-zA-Z0-9.\s]+?)(?:\s+via|\s+successfully|\.|$)/i);
    const sentMatch = notificationText.match(/^([a-zA-Z0-9.\s]+?)\s+sent\s+you/i);

    if (fromMatch && fromMatch[1]) {
      const extracted = fromMatch[1].trim();
      if (!/phonepe|gpay|google pay|paytm|upi/i.test(extracted)) {
        name = extracted;
      }
    } else if (sentMatch && sentMatch[1]) {
      const extracted = sentMatch[1].trim();
      if (!/phonepe|gpay|google pay|paytm|upi/i.test(extracted)) {
        name = extracted;
      }
    }

    // Insert into Neon Database
    await db.insert(transactions).values({
      name: name.substring(0, 50),
      subtitle: notificationText.substring(0, 255),
      icon: icon,
      amount: Math.round(amount),
      category: "upi",
    });

    return NextResponse.json({ success: true, message: "Transaction processed successfully!" }, { status: 200 });
  } catch (error) {
    console.error("Error inserting transaction:", error);
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
