import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const signalType = searchParams.get('signalType')
    const contributorId = searchParams.get('contributorId')

    let riskSignals
    if (signalType) {
      riskSignals = await db.riskSignal.findMany({
        where: { signalType },
        include: {
          zkProofAttachments: true,
          contributions: {
            include: {
              contributor: true
            }
          }
        }
      })
    } else if (contributorId) {
      riskSignals = await db.riskSignal.findMany({
        where: { contributorId },
        include: {
          zkProofAttachments: true,
          contributions: {
            include: {
              contributor: true
            }
          }
        }
      })
    } else {
      riskSignals = await db.riskSignal.findMany({
        include: {
          zkProofAttachments: true,
          contributions: {
            include: {
              contributor: true
            }
          }
        }
      })
    }

    // Apply differential privacy filters
    const filteredSignals = riskSignals.map(signal => ({
      ...signal,
      // Add noise to confidence scores for privacy
      confidence: Math.max(0, Math.min(1, signal.confidence + (Math.random() - 0.5) * 0.1))
    }))

    return NextResponse.json({
      success: true,
      data: filteredSignals
    })
  } catch (error) {
    console.error('Error fetching risk signals:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch risk signals' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { signalType, category, severity, confidence, dataHash, metadata, contributorId } = body

    if (!signalType || !category || !severity || !confidence || !dataHash || !contributorId) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if contributor exists
    const contributor = await db.contributorProfile.findUnique({
      where: { id: contributorId }
    })

    if (!contributor) {
      return NextResponse.json(
        { success: false, error: 'Contributor not found' },
        { status: 404 }
      )
    }

    // Create risk signal with privacy protection
    const riskSignal = await db.riskSignal.create({
      data: {
        signalType,
        category,
        severity,
        confidence: Math.max(0, Math.min(1, confidence)), // Clamp to 0-1
        dataHash,
        metadata: JSON.stringify(metadata || {}),
        contributorId,
        verified: false,
        verificationCount: 0
      }
    })

    // Create contribution record
    await db.contribution.create({
      data: {
        contributorId,
        riskSignalId: riskSignal.id,
        type: 'SIGNAL',
        impact: confidence,
        rewards: Math.floor(confidence * 100) // Base reward points
      }
    })

    return NextResponse.json({
      success: true,
      data: riskSignal
    })
  } catch (error) {
    console.error('Error creating risk signal:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create risk signal' },
      { status: 500 }
    )
  }
}

// Add ZK proof attachment
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { riskSignalId, proofType, proofData } = body

    if (!riskSignalId || !proofType || !proofData) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create ZK proof attachment
    const zkProof = await db.zKProofAttachment.create({
      data: {
        riskSignalId,
        proofType,
        proofData,
        verified: false
      }
    })

    return NextResponse.json({
      success: true,
      data: zkProof
    })
  } catch (error) {
    console.error('Error creating ZK proof attachment:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create ZK proof attachment' },
      { status: 500 }
    )
  }
}