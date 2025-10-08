import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const regulatorId = searchParams.get('regulatorId')
    const dslRuleId = searchParams.get('dslRuleId')

    let coSignatures
    if (regulatorId) {
      coSignatures = await db.regulatorCoSignature.findMany({
        where: { regulatorId },
        include: {
          regulator: true,
          dslRule: {
            include: {
              knowledgeObject: true
            }
          }
        }
      })
    } else if (dslRuleId) {
      coSignatures = await db.regulatorCoSignature.findMany({
        where: { dslRuleId },
        include: {
          regulator: true,
          dslRule: {
            include: {
              knowledgeObject: true
            }
          }
        }
      })
    } else {
      coSignatures = await db.regulatorCoSignature.findMany({
        include: {
          regulator: true,
          dslRule: {
            include: {
              knowledgeObject: true
            }
          }
        }
      })
    }

    return NextResponse.json({
      success: true,
      data: coSignatures
    })
  } catch (error) {
    console.error('Error fetching co-signatures:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch co-signatures' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { regulatorId, dslRuleId, signature, comments } = body

    if (!regulatorId || !dslRuleId || !signature) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: regulatorId, dslRuleId, signature' },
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

    // Check if DSL rule exists
    const dslRule = await db.dSLRule.findUnique({
      where: { id: dslRuleId }
    })

    if (!dslRule) {
      return NextResponse.json(
        { success: false, error: 'DSL rule not found' },
        { status: 404 }
      )
    }

    // Create co-signature
    const coSignature = await db.regulatorCoSignature.create({
      data: {
        regulatorId,
        dslRuleId,
        signature,
        timestamp: new Date(),
        status: 'PENDING',
        comments: comments || null
      }
    })

    return NextResponse.json({
      success: true,
      data: coSignature
    })
  } catch (error) {
    console.error('Error creating co-signature:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create co-signature' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, status, comments } = body

    if (!id || !status) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: id, status' },
        { status: 400 }
      )
    }

    const coSignature = await db.regulatorCoSignature.update({
      where: { id },
      data: {
        status,
        comments: comments !== undefined ? comments : undefined
      }
    })

    return NextResponse.json({
      success: true,
      data: coSignature
    })
  } catch (error) {
    console.error('Error updating co-signature:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update co-signature' },
      { status: 500 }
    )
  }
}