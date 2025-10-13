import { NextRequest, NextResponse } from 'next/server'

interface DSLRule {
  id: string
  name: string
  description?: string
  code: string
  language: string
  version: string
  status: "DRAFT" | "ACTIVE" | "DEPRECATED"
  compiledAt?: string
  knowledgeObjectId: string
  knowledgeObject: {
    id: string
    name: string
    jurisdiction: string
    category: string
    type: string
    source: string
    version: string
    status: string
    createdAt: string
    updatedAt: string
  }
  ruleVersions: Array<{
    id: string
    version: string
    code: string
    status: string
    isActive: boolean
  }>
  decisionBundles: Array<{
    id: string
    name: string
    status: string
    confidence: number
    createdAt: string
  }>
  certifications: Array<{
    id: string
    level: string
    status: string
    createdAt: string
  }>
  createdAt: string
  updatedAt: string
}

// Mock data store (in a real app, this would be a database)
const mockDSLRules: DSLRule[] = [
  {
    id: "dsl-001",
    name: "AML Travel Rule - United States",
    description: "Anti-Money Laundering Travel Rule compliance for financial institutions",
    code: `@def-high-value = 10000 USD`,
    language: "DSL",
    version: "1.0",
    status: "ACTIVE",
    compiledAt: "2025-06-23T10:00:00Z",
    knowledgeObjectId: "KO-UNITED_STATES_REGTECH_v1",
    knowledgeObject: {
      id: "KO-UNITED_STATES_REGTECH_v1",
      name: "Federal Reserve Payment System Regulations",
      jurisdiction: "United States",
      category: "RegTech",
      type: "Regulation",
      source: "Federal Reserve",
      version: "2025.1",
      status: "ACTIVE",
      createdAt: "2025-06-23T09:00:00Z",
      updatedAt: "2025-06-23T09:00:00Z"
    },
    ruleVersions: [],
    decisionBundles: [],
    certifications: [],
    createdAt: "2025-06-23T09:00:00Z",
    updatedAt: "2025-06-23T10:00:00Z"
  }
]

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params
    
    // Find the rule by ID
    const rule = mockDSLRules.find(r => r.id === id)
    
    if (!rule) {
      return NextResponse.json(
        { success: false, error: 'DSL rule not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: rule
    })
  } catch (error) {
    console.error('Error fetching DSL rule:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch DSL rule' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params
    const body = await request.json()
    
    // Find the rule by ID
    const ruleIndex = mockDSLRules.findIndex(r => r.id === id)
    
    if (ruleIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'DSL rule not found' },
        { status: 404 }
      )
    }

    // Update the rule
    const updatedRule: DSLRule = {
      ...mockDSLRules[ruleIndex],
      name: body.name || mockDSLRules[ruleIndex].name,
      description: body.description || mockDSLRules[ruleIndex].description,
      code: body.code || mockDSLRules[ruleIndex].code,
      status: body.status || mockDSLRules[ruleIndex].status,
      updatedAt: new Date().toISOString()
    }

    mockDSLRules[ruleIndex] = updatedRule

    return NextResponse.json({
      success: true,
      data: updatedRule,
      message: 'DSL rule updated successfully'
    })
  } catch (error) {
    console.error('Error updating DSL rule:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update DSL rule' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params
    
    // Find the rule by ID
    const ruleIndex = mockDSLRules.findIndex(r => r.id === id)
    
    if (ruleIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'DSL rule not found' },
        { status: 404 }
      )
    }

    // Remove the rule
    mockDSLRules.splice(ruleIndex, 1)

    return NextResponse.json({
      success: true,
      message: 'DSL rule deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting DSL rule:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete DSL rule' },
      { status: 500 }
    )
  }
}