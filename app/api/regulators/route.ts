import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const jurisdiction = searchParams.get('jurisdiction')

    let regulators
    if (type) {
      regulators = await db.regulatorProfile.findMany({
        where: { type },
        include: {
          coSignatures: true,
          sandboxSessions: true,
          certifications: true
        }
      })
    } else if (jurisdiction) {
      regulators = await db.regulatorProfile.findMany({
        where: { jurisdiction },
        include: {
          coSignatures: true,
          sandboxSessions: true,
          certifications: true
        }
      })
    } else {
      regulators = await db.regulatorProfile.findMany({
        include: {
          coSignatures: true,
          sandboxSessions: true,
          certifications: true
        }
      })
    }

    return NextResponse.json({
      success: true,
      data: regulators
    })
  } catch (error) {
    console.error('Error fetching regulators:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch regulators' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, type, jurisdiction, contact, permissions } = body

    if (!name || !type || !jurisdiction) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, type, jurisdiction' },
        { status: 400 }
      )
    }

    // Create regulator profile
    const regulator = await db.regulatorProfile.create({
      data: {
        name,
        type,
        jurisdiction,
        contact: contact || null,
        permissions: JSON.stringify(permissions || {}),
        isActive: true
      },
      include: {
        coSignatures: true,
        sandboxSessions: true,
        certifications: true
      }
    })

    return NextResponse.json({
      success: true,
      data: regulator
    })
  } catch (error) {
    console.error('Error creating regulator:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create regulator' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, name, type, jurisdiction, contact, permissions, isActive } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Missing required field: id' },
        { status: 400 }
      )
    }

    const regulator = await db.regulatorProfile.update({
      where: { id },
      data: {
        name: name || undefined,
        type: type || undefined,
        jurisdiction: jurisdiction || undefined,
        contact: contact || undefined,
        permissions: permissions ? JSON.stringify(permissions) : undefined,
        isActive: isActive !== undefined ? isActive : undefined
      },
      include: {
        coSignatures: true,
        sandboxSessions: true,
        certifications: true
      }
    })

    return NextResponse.json({
      success: true,
      data: regulator
    })
  } catch (error) {
    console.error('Error updating regulator:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update regulator' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Missing required parameter: id' },
        { status: 400 }
      )
    }

    await db.regulatorProfile.delete({
      where: { id }
    })

    return NextResponse.json({
      success: true,
      message: 'Regulator deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting regulator:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete regulator' },
      { status: 500 }
    )
  }
}