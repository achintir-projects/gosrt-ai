import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const status = searchParams.get('status')

    let testRuns
    if (type) {
      testRuns = await db.testRun.findMany({
        where: { type }
      })
    } else if (status) {
      testRuns = await db.testRun.findMany({
        where: { status }
      })
    } else {
      testRuns = await db.testRun.findMany()
    }

    return NextResponse.json({
      success: true,
      data: testRuns
    })
  } catch (error) {
    console.error('Error fetching test runs:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch test runs' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, type, target, parameters } = body

    if (!name || !type || !target || !parameters) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, type, target, parameters' },
        { status: 400 }
      )
    }

    const testRun = await db.testRun.create({
      data: {
        name,
        type,
        target,
        parameters: JSON.stringify(parameters),
        status: 'PENDING'
      }
    })

    return NextResponse.json({
      success: true,
      data: testRun
    })
  } catch (error) {
    console.error('Error creating test run:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create test run' },
      { status: 500 }
    )
  }
}