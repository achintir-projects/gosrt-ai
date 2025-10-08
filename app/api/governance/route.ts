import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    // Check database connection
    try {
      await db.$queryRaw`SELECT 1`
    } catch (dbError) {
      console.error('Database connection error:', dbError)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Database connection failed',
          details: process.env.NODE_ENV === 'development' ? String(dbError) : undefined
        },
        { status: 503 }
      )
    }

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const status = searchParams.get('status')

    let workflows: any[]
    try {
      if (type) {
        workflows = await db.governanceWorkflow.findMany({
          where: { type }
        })
      } else if (status) {
        workflows = await db.governanceWorkflow.findMany({
          where: { status }
        })
      } else {
        workflows = await db.governanceWorkflow.findMany()
      }
    } catch (queryError) {
      console.error('Error querying governance workflows:', queryError)
      workflows = [] // Return empty array instead of failing
    }

    // Also get RACI roles and regulatory signatures
    let [raciRoles, regulatorySignatures]: [any[], any[]] = [[], []]
    try {
      [raciRoles, regulatorySignatures] = await Promise.all([
        db.rACIRole.findMany(),
        db.regulatorySignature.findMany({
          include: {
            decisionBundle: true
          }
        })
      ])
    } catch (relatedError) {
      console.error('Error querying related data:', relatedError)
      // Continue with empty arrays
    }

    return NextResponse.json({
      success: true,
      data: {
        workflows,
        raciRoles,
        regulatorySignatures
      }
    })
  } catch (error) {
    console.error('Unexpected error in governance API:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error',
        details: process.env.NODE_ENV === 'development' ? String(error) : undefined
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, type, priority, requestor, description, payload } = body

    if (!name || !type || !requestor || !description) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, type, requestor, description' },
        { status: 400 }
      )
    }

    // Create governance workflow
    const workflow = await db.governanceWorkflow.create({
      data: {
        name,
        type,
        priority: priority || 'MEDIUM',
        requestor,
        description,
        payload: JSON.stringify(payload || {}),
        status: 'PENDING'
      }
    })

    // Create initial RACI role assignment
    await db.rACIRole.create({
      data: {
        entityId: workflow.id,
        entityType: 'GOVERNANCE_WORKFLOW',
        responsible: requestor,
        accountable: requestor,
        effectiveFrom: new Date()
      }
    })

    return NextResponse.json({
      success: true,
      data: workflow
    })
  } catch (error) {
    console.error('Error creating governance workflow:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create governance workflow' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, status, approvals, comments } = body

    if (!id || !status) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: id, status' },
        { status: 400 }
      )
    }

    const workflow = await db.governanceWorkflow.update({
      where: { id },
      data: {
        status,
        approvals: approvals ? JSON.stringify(approvals) : undefined,
        completedAt: status === 'COMPLETED' ? new Date() : undefined
      }
    })

    return NextResponse.json({
      success: true,
      data: workflow
    })
  } catch (error) {
    console.error('Error updating governance workflow:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update governance workflow' },
      { status: 500 }
    )
  }
}