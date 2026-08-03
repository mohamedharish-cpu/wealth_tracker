import { NextResponse } from 'next/server';
import { db } from '@/db'; // unga db connection path antha project-ku etha mathiri maathikonga
import { transactions } from '@/db/schema'; // unga schema path

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Inga Neon database-la insert panra code varanum (e.g., using Drizzle ORM)
    await db.insert(transactions).values({
      name: body.name,
      subtitle: body.subtitle,
      icon: body.icon,
      amount: body.amount,
      category: body.category,
    });

    return NextResponse.json({ success: true, message: "Transaction added successfully!" }, { status: 200 });
  } catch (error) {
    console.error("Error inserting transaction:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
