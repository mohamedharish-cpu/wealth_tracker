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

    // 1. Safe Amount Extraction
    const amountMatch = notificationText.match(/(?:[₹]|Rs\.?|INR)\s*([0-9,]+(\.\d+)?)/i);
    let amount = amountMatch ? parseFloat(amountMatch[1].replace(/,/g, '')) : 2; // Default to 2 if not found

    const isReceived = /received|from|credited/i.test(notificationText);
    if (!isReceived && amount > 0) {
      amount = -Math.abs(amount);
    } else {
      amount = Math.abs(amount);
    }

    // 2. App Detection
    let icon = "upi";
    let appName = "UPI Payment";
    if (/gpay|google pay/i.test(notificationText)) {
      icon = "gpay";
      appName = "Google Pay";
    } else if (/phonepe/i.test(notificationText)) {
      icon = "phonepe";
      appName = "PhonePe";
    } else if (/paytm/i.test(notificationText)) {
      icon = "paytm";
      appName = "Paytm";
    }

    // 3. Name Extraction
    let name = appName;
    const nameMatch = notificationText.match(/(?:from|to)\s+([a-zA-Z\s]+?)(?:\s+via|\s+successfully|\.|$)/i);
    if (nameMatch && nameMatch[1]) {
      name = nameMatch[1].trim();
    }

    // Insert into database safely
    await db.insert(transactions).values({
      name: name.substring(0, 50),
      subtitle: notificationText.substring(0, 255),
      icon: icon,
      amount: Math.round(amount), // Ensures integer format for Neon
      category: "upi",
    });

    return NextResponse.json({ success: true, message: "Saved successfully!" }, { status: 200 });
  } catch (error) {
    console.error("Error inserting transaction:", error);
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
