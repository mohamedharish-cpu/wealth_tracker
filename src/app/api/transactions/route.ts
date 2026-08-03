import { NextResponse } from 'next/server';
import { db } from '@/db';
import { transactions } from '@/db/schema';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const notificationText = body.notificationText || "";

    // 1. Automatically extract amount (e.g., ₹2, Rs. 2, etc.)
    const amountMatch = notificationText.match(/(?:[₹]|Rs\.?|INR)\s*([0-9,]+(\.\d+)?)/i);
    let amount = amountMatch ? parseFloat(amountMatch[1].replace(/,/g, '')) : 0;

    // Check if money is received or sent
    const isReceived = /received|from/i.test(notificationText);
    if (!isReceived) {
      amount = -Math.abs(amount); // Sent money (Negative)
    } else {
      amount = Math.abs(amount);  // Received money (Positive)
    }

    // 2. Automatically detect which app was used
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

    // 3. Extract Name (From/To whom)
    let name = appName;
    const nameMatch = notificationText.match(/(?:from|to)\s+([a-zA-Z\s]+?)(?:\s+via|\s+successfully|\.|$)/i);
    if (nameMatch && nameMatch[1]) {
      name = nameMatch[1].trim();
    }

    // Insert into Neon Database dynamically
    await db.insert(transactions).values({
      name: name,
      subtitle: notificationText,
      icon: icon,
      amount: amount,
      category: "upi",
    });

    return NextResponse.json({ success: true, message: "Transaction parsed and saved!" }, { status: 200 });
  } catch (error) {
    console.error("Error parsing transaction:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
