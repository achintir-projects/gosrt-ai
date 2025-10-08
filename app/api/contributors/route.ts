import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const tier = searchParams.get('tier')
    const status = searchParams.get('status')

    let contributors
    if (tier) {
      contributors = await db.contributorProfile.findMany({
        where: { tier },
        include: {
          contributions: true
        }
      })
    } else if (status) {
      contributors = await db.contributorProfile.findMany({
        where: { status },
        include: {
          contributions: true
        }
      })
    } else {
      contributors = await db.contributorProfile.findMany({
        include: {
          contributions: true
        }
      })
    }

    return NextResponse.json({
      success: true,
      data: contributors
    })
  } catch (error) {
    console.error('Error fetching contributors:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch contributors' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, organization, tier } = body

    if (!name || !tier) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, tier' },
        { status: 400 }
      )
    }

    const contributor = await db.contributorProfile.create({
      data: {
        name,
        organization,
        tier,
        reputationScore: 50.0, // Starting reputation
        signalsContributed: 0,
        verificationAccuracy: 0.0,
        status: 'ACTIVE'
      }
    })

    return NextResponse.json({
      success: true,
      data: contributor
    })
  } catch (error) {
    console.error('Error creating contributor:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create contributor' },
      { status: 500 }
    )
  }
}