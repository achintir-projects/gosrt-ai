import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    // Mock evidence data for demo
    const evidence = {
      evidence_id: "ev_" + Date.now(),
      transaction_id: "tx_12345",
      policy_id: "pol_67890",
      created_at: new Date().toISOString(),
      audit_trail: [
        {
          timestamp: new Date(Date.now() - 300000).toISOString(),
          action: "Transaction Ingested",
          details: "5 transactions processed from CSV upload"
        },
        {
          timestamp: new Date(Date.now() - 240000).toISOString(),
          action: "Policy Applied",
          details: "AML Travel Rule policy v2.1 executed"
        },
        {
          timestamp: new Date(Date.now() - 180000).toISOString(),
          action: "Risk Assessment",
          details: "2 transactions flagged for review"
        },
        {
          timestamp: new Date(Date.now() - 120000).toISOString(),
          action: "Evidence Generated",
          details: "Audit trail created with cryptographic signature"
        },
        {
          timestamp: new Date().toISOString(),
          action: "Filing Prepared",
          details: "Regulatory filing package ready for submission"
        }
      ],
      watermark: {
        signature: "0x" + Math.random().toString(16).substr(2, 64),
        timestamp: new Date().toISOString(),
        version: "GOSRT-AI-v1.0"
      },
      compliance_score: 98.5,
      flagged_items: 2,
      total_items: 5,
      processing_time: "1.2s"
    }

    return NextResponse.json(evidence)
  } catch (error) {
    console.error('Evidence API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}