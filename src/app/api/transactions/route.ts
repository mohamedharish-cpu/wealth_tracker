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

    // 1. Robust Amount Extraction (Finds ₹, Rs, INR or any valid number in text)
    const amountMatch = notificationText.match(/(?:[₹]|Rs\.?|INR)\s*([0-9,]+(\.\d+)?)/i);
    let amount = 0;
    
    if (amountMatch && amountMatch[1]) {
      amount = parseFloat(amountMatch[1].replace(/,/g, ''));
    } else {
      // Fallback: extract any number if explicit currency symbol is missing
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

    // 3. Name Extraction
    let name = "UPI Payment";
    const nameMatch = notificationText.match(/(?:from|to)\s+([a-zA-Z0-9.\s]+?)(?:\s+via|\s+successfully|\.|$)/i);
    if (nameMatch && nameMatch[1]) {
      name = nameMatch[1].trim();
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
