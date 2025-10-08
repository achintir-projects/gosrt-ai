import { NextResponse } from "next/server";

// Mock ingestion API that simulates processing transactions
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { transactions } = body;
    
    // Simulate processing
    const processed = {
      total_transactions: transactions.length,
      flagged_transactions: transactions.filter((t: any) => parseFloat(t.amount) > 10000).length,
      high_risk_countries: ['NG', 'AE'],
      processing_time: '0.8s',
      timestamp: new Date().toISOString()
    };
    
    return NextResponse.json(processed);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process transactions' }, { status: 500 });
  }
}