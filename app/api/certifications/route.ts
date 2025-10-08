import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const regulatorId = searchParams.get('regulatorId')
    const dslRuleId = searchParams.get('dslRuleId')

    let certifications
    if (regulatorId) {
      certifications = await db.certification.findMany({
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
      certifications = await db.certification.findMany({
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
      certifications = await db.certification.findMany({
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
      data: certifications
    })
  } catch (error) {
    console.error('Error fetching certifications:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch certifications' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { regulatorId, dslRuleId, level, validFrom, validTo, metadata } = body

    if (!regulatorId || !dslRuleId || !level || !validFrom) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: regulatorId, dslRuleId, level, validFrom' },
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

    // Create certification
    const certification = await db.certification.create({
      data: {
        regulatorId,
        dslRuleId,
        level,
        status: 'PENDING',
        validFrom: new Date(validFrom),
        validTo: validTo ? new Date(validTo) : null,
        metadata: metadata ? JSON.stringify(metadata) : null
      }
    })

    return NextResponse.json({
      success: true,
      data: certification
    })
  } catch (error) {
    console.error('Error creating certification:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create certification' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, status, validTo, metadata } = body

    if (!id || !status) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: id, status' },
        { status: 400 }
      )
    }

    const certification = await db.certification.update({
      where: { id },
      data: {
        status,
        validTo: validTo ? new Date(validTo) : undefined,
        metadata: metadata !== undefined ? JSON.stringify(metadata) : undefined
      }
    })

    return NextResponse.json({
      success: true,
      data: certification
    })
  } catch (error) {
    console.error('Error updating certification:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update certification' },
      { status: 500 }
    )
  }
}