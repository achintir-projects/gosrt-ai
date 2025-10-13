import { NextResponse } from 'next/server'

export const dynamic = 'force-static'

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    message: 'GOSRT AI Static Export',
    timestamp: new Date().toISOString()
  })
}