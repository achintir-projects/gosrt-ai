import { NextRequest, NextResponse } from 'next/server'
import { readFileSync } from 'fs'
import { join } from 'path'

interface DecisionBundle {
  bundle_id: string
  tenant_id: string
  jurisdiction: string
  agent_type: string
  model_version: string
  input_hash: string
  output_hash: string
  ko_refs: string[]
  dsl_rule_refs: string[]
  policy_verdicts: Record<string, string>
  explainability: {
    method: string
    top_features: string[]
  }
  drift_score: number
  fairness_metrics: {
    group_gap: number
  }
  data_residency: string
  timestamp: string
  replay_time?: number
  replay_status?: "success" | "failed" | "pending"
  digital_signature?: string
  provenance?: {
    knowledge_objects: Array<{
      ko_id: string
      title: string
      confidence: string
      publisher: string
      effective_date: string
    }>
    rule_lineage: Array<{
      rule_id: string
      rule_name: string
      compilation_timestamp: string
      status: string
    }>
  }
}

// Cache for decision bundles
let decisionBundlesCache: DecisionBundle[] | null = null
let cacheTimestamp = 0
const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

// Load decision bundles from JSON file
function loadDecisionBundles(): DecisionBundle[] {
  try {
    const filePath = join(process.cwd(), 'enhanced-decision-bundles.json')
    const fileContent = readFileSync(filePath, 'utf-8')
    return JSON.parse(fileContent)
  } catch (error) {
    console.error('Error loading decision bundles:', error)
    return []
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '200')
    const agentType = searchParams.get('agentType') || undefined
    const jurisdiction = searchParams.get('jurisdiction') || undefined
    const search = searchParams.get('search') || undefined

    // Check cache first
    const now = Date.now()
    if (!decisionBundlesCache || now - cacheTimestamp > CACHE_TTL) {
      decisionBundlesCache = loadDecisionBundles()
      cacheTimestamp = now
      console.log(`Loaded ${decisionBundlesCache.length} decision bundles into cache`)
    }

    let filteredBundles = [...decisionBundlesCache]

    // Apply filters
    if (agentType && agentType !== 'all') {
      filteredBundles = filteredBundles.filter(bundle => bundle.agent_type === agentType)
    }

    if (jurisdiction && jurisdiction !== 'all') {
      filteredBundles = filteredBundles.filter(bundle => bundle.jurisdiction === jurisdiction)
    }

    if (search) {
      const searchLower = search.toLowerCase()
      filteredBundles = filteredBundles.filter(bundle =>
        bundle.bundle_id.toLowerCase().includes(searchLower) ||
        bundle.tenant_id.toLowerCase().includes(searchLower) ||
        bundle.agent_type.toLowerCase().includes(searchLower) ||
        bundle.dsl_rule_refs.some(ref => ref.toLowerCase().includes(searchLower))
      )
    }

    // Apply pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedBundles = filteredBundles.slice(startIndex, endIndex)

    // Get unique values for filters
    const uniqueAgentTypes = [...new Set(decisionBundlesCache.map(b => b.agent_type))].sort()
    const uniqueJurisdictions = [...new Set(decisionBundlesCache.map(b => b.jurisdiction))].sort()

    // Calculate statistics
    const stats = {
      totalBundles: decisionBundlesCache.length,
      filteredBundles: filteredBundles.length,
      totalPages: Math.ceil(filteredBundles.length / limit),
      successRate: decisionBundlesCache.filter(b => b.replay_status === 'success').length / decisionBundlesCache.length,
      averageDriftScore: decisionBundlesCache.reduce((sum, b) => sum + b.drift_score, 0) / decisionBundlesCache.length,
      agentTypes: uniqueAgentTypes.length,
      jurisdictions: uniqueJurisdictions.length
    }

    return NextResponse.json({
      success: true,
      data: {
        decisionBundles: paginatedBundles,
        pagination: {
          total: filteredBundles.length,
          page,
          limit,
          totalPages: Math.ceil(filteredBundles.length / limit)
        },
        filters: {
          agentTypes: uniqueAgentTypes,
          jurisdictions: uniqueJurisdictions
        },
        statistics: stats,
        metadata: {
          cached: true,
          cacheTimestamp,
          version: '1.0',
          generatedAt: '2025-06-23T10:00:00.000Z'
        }
      },
      timestamp: now
    })

  } catch (error) {
    console.error('Error fetching decision bundles:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch decision bundles',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, bundle } = body

    if (action === 'replay') {
      // Simulate bundle replay
      const replayResult = {
        bundle_id: bundle.bundle_id,
        replay_status: Math.random() > 0.2 ? 'success' : 'failed',
        replay_time: Math.random() * 0.2,
        timestamp: new Date().toISOString()
      }

      return NextResponse.json({
        success: true,
        data: replayResult,
        message: 'Bundle replay initiated successfully'
      })
    }

    if (action === 'export') {
      // Simulate bundle export
      const exportResult = {
        bundle_id: bundle.bundle_id,
        export_format: 'json',
        download_url: `/api/decision-bundles/${bundle.bundle_id}/export`,
        timestamp: new Date().toISOString()
      }

      return NextResponse.json({
        success: true,
        data: exportResult,
        message: 'Bundle export ready for download'
      })
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Invalid action',
        message: 'Supported actions: replay, export'
      },
      { status: 400 }
    )
  } catch (error) {
    console.error('Error processing decision bundle:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process decision bundle',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}