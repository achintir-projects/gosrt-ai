import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const regulatorId = searchParams.get('regulatorId')

    let sandboxSessions
    if (regulatorId) {
      sandboxSessions = await db.regulatorSandboxSession.findMany({
        where: { regulatorId },
        include: {
          regulator: true
        }
      })
    } else {
      sandboxSessions = await db.regulatorSandboxSession.findMany({
        include: {
          regulator: true
        }
      })
    }

    return NextResponse.json({
      success: true,
      data: sandboxSessions
    })
  } catch (error) {
    console.error('Error fetching sandbox sessions:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch sandbox sessions' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { regulatorId, name, description, testData } = body

    if (!regulatorId || !name) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: regulatorId, name' },
        { status: 400 }
      )
    }

    // Check if regulator exists and is active
    const regulator = await db.regulatorProfile.findUnique({
      where: { id: regulatorId }
    })

    if (!regulator || !regulator.isActive) {
      return NextResponse.json(
        { success: false, error: 'Regulator not found or inactive' },
        { status: 404 }
      )
    }

    // Create sandbox session
    const sandboxSession = await db.regulatorSandboxSession.create({
      data: {
        regulatorId,
        name,
        description: description || null,
        testData: JSON.stringify(testData || {}),
        status: 'ACTIVE'
      }
    })

    return NextResponse.json({
      success: true,
      data: sandboxSession
    })
  } catch (error) {
    console.error('Error creating sandbox session:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create sandbox session' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, status, results, pushedRules } = body

    if (!id || !status) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: id, status' },
        { status: 400 }
      )
    }

    const sandboxSession = await db.regulatorSandboxSession.update({
      where: { id },
      data: {
        status,
        results: results ? JSON.stringify(results) : undefined,
        pushedRules: pushedRules ? JSON.stringify(pushedRules) : undefined
      }
    })

    return NextResponse.json({
      success: true,
      data: sandboxSession
    })
  } catch (error) {
    console.error('Error updating sandbox session:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update sandbox session' },
      { status: 500 }
    )
  }
}

// Push rule to sandbox endpoint
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { sessionId, ruleId } = body

    if (!sessionId || !ruleId) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: sessionId, ruleId' },
        { status: 400 }
      )
    }

    // Get sandbox session
    const sandboxSession = await db.regulatorSandboxSession.findUnique({
      where: { id: sessionId }
    })

    if (!sandboxSession) {
      return NextResponse.json(
        { success: false, error: 'Sandbox session not found' },
        { status: 404 }
      )
    }

    // Get current pushed rules or initialize empty array
    const currentPushedRules = sandboxSession.pushedRules 
      ? JSON.parse(sandboxSession.pushedRules) 
      : []

    // Add new rule if not already present
    if (!currentPushedRules.includes(ruleId)) {
      currentPushedRules.push(ruleId)
    }

    // Update sandbox session
    const updatedSession = await db.regulatorSandboxSession.update({
      where: { id: sessionId },
      data: {
        pushedRules: JSON.stringify(currentPushedRules)
      }
    })

    return NextResponse.json({
      success: true,
      data: updatedSession
    })
  } catch (error) {
    console.error('Error pushing rule to sandbox:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to push rule to sandbox' },
      { status: 500 }
    )
  }
}