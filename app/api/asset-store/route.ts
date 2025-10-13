import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const type = searchParams.get('type')

    let assets
    if (category) {
      assets = await db.assetStore.findMany({
        where: { category },
        include: {
          publisher: true,
          transactions: true
        }
      })
    } else if (type) {
      assets = await db.assetStore.findMany({
        where: { type },
        include: {
          publisher: true,
          transactions: true
        }
      })
    } else {
      assets = await db.assetStore.findMany({
        include: {
          publisher: true,
          transactions: true
        }
      })
    }

    return NextResponse.json({
      success: true,
      data: assets
    })
  } catch (error) {
    console.error('Error fetching assets:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch assets' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, type, category, description, metadata, publisherId, price } = body

    if (!name || !type || !category || !publisherId) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, type, category, publisherId' },
        { status: 400 }
      )
    }

    // Check if publisher exists
    const publisher = await db.publisher.findUnique({
      where: { id: publisherId }
    })

    if (!publisher) {
      return NextResponse.json(
        { success: false, error: 'Publisher not found' },
        { status: 404 }
      )
    }

    // Create asset
    const asset = await db.assetStore.create({
      data: {
        name,
        type,
        category,
        description: description || null,
        metadata: JSON.stringify(metadata || {}),
        publisherId,
        price: price || null,
        rating: 0.0,
        downloadCount: 0,
        status: 'ACTIVE'
      }
    })

    return NextResponse.json({
      success: true,
      data: asset
    })
  } catch (error) {
    console.error('Error creating asset:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create asset' },
      { status: 500 }
    )
  }
}

// Purchase asset endpoint
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { assetId, buyerId, amount } = body

    if (!assetId || !buyerId || !amount) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: assetId, buyerId, amount' },
        { status: 400 }
      )
    }

    // Check if asset exists
    const asset = await db.assetStore.findUnique({
      where: { id: assetId }
    })

    if (!asset) {
      return NextResponse.json(
        { success: false, error: 'Asset not found' },
        { status: 404 }
      )
    }

    // Calculate commission (30% platform fee)
    const commission = amount * 0.3
    const netAmount = amount - commission

    // Create transaction
    const transaction = await db.transaction.create({
      data: {
        assetId,
        buyerId,
        amount,
        commission,
        status: 'PENDING'
      }
    })

    // Update asset download count
    await db.assetStore.update({
      where: { id: assetId },
      data: {
        downloadCount: asset.downloadCount + 1
      }
    })

    return NextResponse.json({
      success: true,
      data: {
        transaction,
        asset,
        commission,
        netAmount
      }
    })
  } catch (error) {
    console.error('Error processing purchase:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process purchase' },
      { status: 500 }
    )
  }
}