// src/app/api/pay/route.ts
import { getAppData, processPayment } from "@/lib/mockData";

// GET handler to fetch current dashboard data
export async function GET() {
  const data = await getAppData();
  return Response.json(data);
}

// POST handler to update the balance dynamically
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const updatedData = await processPayment(Number(body.amount));
    return Response.json({ success: true, data: updatedData });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "An error occurred";
    return Response.json({ success: false, error: message }, { status: 400 });
  }
}
