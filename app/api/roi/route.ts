import { NextResponse } from "next/server";

// Mock ROI calculation API
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { ftes_redeployed, fines_avoided } = body;
    
    const fte_cost = 110000;
    const avg_fine_avoided = 500000;
    const platform_cost = 300000;
    
    const savings = (ftes_redeployed * fte_cost) + (fines_avoided * avg_fine_avoided);
    const roi = ((savings - platform_cost) / platform_cost) * 100;
    const payback_period = platform_cost / (savings / 12);
    
    return NextResponse.json({
      roi: Math.round(roi),
      payback_period: Math.round(payback_period * 10) / 10,
      annual_savings: savings,
      platform_cost: platform_cost
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to calculate ROI' }, { status: 500 });
  }
}