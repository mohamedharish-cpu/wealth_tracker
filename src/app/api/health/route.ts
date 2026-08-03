import { db } from "@/db";
import { transactions } from "@/db/schema";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

const SEED = [
  { name: "Bating", subtitle: "15 tane, 2023", icon: "bag", amount: -13686, category: "shopping" },
  { name: "Fwtanoot", subtitle: "6 bhars", icon: "coin", amount: -13000, category: "food" },
  { name: "Transaction", subtitle: "3 marrs", icon: "rupee", amount: -13360, category: "transfer" },
  { name: "Comimd", subtitle: "1 biand", icon: "card", amount: -5570, category: "bills" },
  { name: "Azure", subtitle: "3 cmurs", icon: "cloud", amount: -12366, category: "software" },
  { name: "Net Worth", subtitle: "3 cnare", icon: "rupee", amount: 913634, category: "income" },
  { name: "Meridian", subtitle: "8 orbs", icon: "card", amount: -8420, category: "bills" },
  { name: "Halcyon", subtitle: "2 tenor", icon: "bag", amount: -21990, category: "shopping" },
  { name: "Vantage", subtitle: "5 quills", icon: "coin", amount: -3200, category: "food" },
  { name: "Solstice", subtitle: "9 vanes", icon: "cloud", amount: -6750, category: "software" },
  { name: "Aurelia", subtitle: "1 crest", icon: "rupee", amount: 42500, category: "income" },
  { name: "Obsidian", subtitle: "4 shards", icon: "card", amount: -1899, category: "bills" },
];

async function ensureSeed() {
  const existing = await db.select().from(transactions).limit(1);
  if (existing.length === 0) {
    await db.insert(transactions).values(SEED);
  }
}

export async function GET() {
  try {
    await ensureSeed();
    const rows = await db
      .select()
      .from(transactions)
      .orderBy(desc(transactions.id));
    return Response.json({ transactions: rows });
  } catch (e) {
    return Response.json(
      { transactions: [], error: (e as Error).message },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    // simple key check so random people can't post fake transactions
    const key = req.headers.get("x-api-key");
    if (key !== process.env.TRANSACTIONS_API_KEY) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { name, subtitle, icon, amount, category } = body;

    if (!name || typeof amount !== "number") {
      return Response.json(
        { error: "name and amount are required" },
        { status: 400 }
      );
    }

    const [row] = await db
      .insert(transactions)
      .values({
        name,
        subtitle: subtitle ?? "",
        icon: icon ?? "rupee",
        amount,
        category: category ?? "general",
      })
      .returning();

    return Response.json({ transaction: row }, { status: 201 });
  } catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 500 });
  }
}