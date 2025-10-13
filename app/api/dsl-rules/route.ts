import { NextRequest, NextResponse } from 'next/server'
import { readFileSync } from 'fs'
import { join } from 'path'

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

// Performance optimizations for 560 rules
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
const INDEX_TTL = 10 * 60 * 1000; // 10 minutes for indices

// Cache for frequently accessed data
let cache: {
  key: string
  data: any
  timestamp: number
} | null = null;

// Load complete DSL rules from JSON file (8,324+ rules including enhanced cyber security under RegTech)
const comprehensiveDSLRules: DSLRule[] = JSON.parse(
  readFileSync(join(process.cwd(), 'enhanced-cybersecurity-dsl-rules.json'), 'utf-8')
)

// Pre-compute indices for performance optimization
const jurisdictionIndex = new Map<string, number[]>()
const domainIndex = new Map<string, number[]>()
const statusIndex = new Map<string, number[]>()

// Build indices
comprehensiveDSLRules.forEach((rule, index) => {
  // Jurisdiction index
  const jurisdiction = rule.knowledgeObject.jurisdiction
  if (!jurisdictionIndex.has(jurisdiction)) {
    jurisdictionIndex.set(jurisdiction, [])
  }
  jurisdictionIndex.get(jurisdiction)!.push(index)

  // Domain index
  const domain = rule.knowledgeObject.category
  if (!domainIndex.has(domain)) {
    domainIndex.set(domain, [])
  }
  domainIndex.get(domain)!.push(index)

  // Status index
  const status = rule.status
  if (!statusIndex.has(status)) {
    statusIndex.set(status, [])
  }
  statusIndex.get(status)!.push(index)
})

// Get unique values for filters
const getUniqueJurisdictions = () => Array.from(jurisdictionIndex.keys()).sort()
const getUniqueDomains = () => Array.from(domainIndex.keys()).sort()
const getUniqueStatuses = () => Array.from(statusIndex.keys()).sort()

// Filter rules based on criteria
const filterRules = (
  jurisdiction?: string,
  domain?: string,
  status?: string,
  search?: string,
  page: number = 1,
  limit: number = 50
) => {
  let filteredIndices: number[] = []

  // Start with all indices
  filteredIndices = Array.from({ length: comprehensiveDSLRules.length }, (_, i) => i)

  // Apply jurisdiction filter
  if (jurisdiction && jurisdiction !== 'All Jurisdictions') {
    const jurisdictionFiltered = jurisdictionIndex.get(jurisdiction) || []
    filteredIndices = filteredIndices.filter(index => jurisdictionFiltered.includes(index))
  }

  // Apply domain filter
  if (domain && domain !== 'All Domains') {
    const domainFiltered = domainIndex.get(domain) || []
    filteredIndices = filteredIndices.filter(index => domainFiltered.includes(index))
  }

  // Apply status filter
  if (status && status !== 'All Status') {
    const statusFiltered = statusIndex.get(status) || []
    filteredIndices = filteredIndices.filter(index => statusFiltered.includes(index))
  }

  // Apply search filter
  if (search) {
    const searchLower = search.toLowerCase()
    filteredIndices = filteredIndices.filter(index => {
      const rule = comprehensiveDSLRules[index]
      return (
        rule.name.toLowerCase().includes(searchLower) ||
        rule.description?.toLowerCase().includes(searchLower) ||
        rule.knowledgeObject.name.toLowerCase().includes(searchLower) ||
        rule.knowledgeObject.source.toLowerCase().includes(searchLower)
      )
    })
  }

  // Apply pagination
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  const paginatedIndices = filteredIndices.slice(startIndex, endIndex)

  return {
    rules: paginatedIndices.map(index => comprehensiveDSLRules[index]),
    total: filteredIndices.length,
    page,
    limit,
    totalPages: Math.ceil(filteredIndices.length / limit)
  }
}

export async function GET(request: NextRequest) {
  try {
    // Parse query parameters
    const { searchParams } = new URL(request.url)
    const jurisdiction = searchParams.get('jurisdiction') || undefined
    const domain = searchParams.get('domain') || undefined
    const status = searchParams.get('status') || undefined
    const search = searchParams.get('search') || undefined
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '50')

    // Create cache key based on query parameters
    const cacheKey = `${jurisdiction || 'all'}|${domain || 'all'}|${status || 'all'}|${search || 'none'}|${page}|${limit}`

    // Check cache first
    const now = Date.now()
    if (cache && cache.key === cacheKey && now - cache.timestamp < CACHE_TTL) {
      console.log('Serving from cache:', cacheKey)
      return NextResponse.json({
        success: true,
        data: cache.data,
        cached: true,
        timestamp: now
      })
    }

    // Filter rules
    const filteredData = filterRules(jurisdiction, domain, status, search, page, limit)

    // Prepare response data
    const responseData = {
      rules: filteredData.rules,
      pagination: {
        total: filteredData.total,
        page: filteredData.page,
        limit: filteredData.limit,
        totalPages: filteredData.totalPages
      },
      filters: {
        jurisdictions: getUniqueJurisdictions(),
        domains: getUniqueDomains(),
        statuses: getUniqueStatuses()
      },
      metadata: {
        totalRules: comprehensiveDSLRules.length,
        totalJurisdictions: getUniqueJurisdictions().length,
        totalDomains: getUniqueDomains().length,
        totalRegulators: Array.from(new Set(comprehensiveDSLRules.map(r => r.knowledgeObject.source))).length,
        version: '3.1',
        generatedAt: '2025-06-23T10:00:00.000Z',
        status: 'Production Ready with 8,324+ Rules (71 Jurisdictions, 9 Domains, Enhanced Cyber Security under RegTech)'
      }
    }

    // Update cache
    cache = {
      key: cacheKey,
      data: responseData,
      timestamp: now
    }

    console.log(`Serving ${filteredData.rules.length} rules of ${filteredData.total} filtered from ${comprehensiveDSLRules.length} total`)
    console.log(`Cache key: ${cacheKey}`)
    if (jurisdiction) console.log(`Jurisdiction filter: ${jurisdiction}`)
    if (domain) console.log(`Domain filter: ${domain}`)
    if (status) console.log(`Status filter: ${status}`)

    return NextResponse.json({
      success: true,
      data: responseData,
      cached: false,
      timestamp: now
    })

  } catch (error) {
    console.error('Error fetching DSL rules:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch DSL rules',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, rule } = body

    if (action === 'create') {
      // Create new rule
      const newRule: DSLRule = {
        id: `dsl-${String(comprehensiveDSLRules.length + 1).padStart(3, '0')}`,
        name: rule.name,
        description: rule.description,
        code: rule.code,
        language: 'DSL',
        version: '1.0',
        status: 'DRAFT',
        compiledAt: new Date().toISOString(),
        knowledgeObjectId: rule.knowledgeObjectId,
        knowledgeObject: rule.knowledgeObject,
        ruleVersions: [
          {
            id: `${rule.id}-v1`,
            version: '1.0',
            code: 'Initial version',
            status: 'DRAFT',
            isActive: true
          }
        ],
        decisionBundles: [],
        certifications: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }

      comprehensiveDSLRules.push(newRule)

      // Rebuild indices
      jurisdictionIndex.clear()
      domainIndex.clear()
      statusIndex.clear()

      comprehensiveDSLRules.forEach((rule, index) => {
        const jurisdiction = rule.knowledgeObject.jurisdiction
        if (!jurisdictionIndex.has(jurisdiction)) {
          jurisdictionIndex.set(jurisdiction, [])
        }
        jurisdictionIndex.get(jurisdiction)!.push(index)

        const domain = rule.knowledgeObject.category
        if (!domainIndex.has(domain)) {
          domainIndex.set(domain, [])
        }
        domainIndex.get(domain)!.push(index)

        const status = rule.status
        if (!statusIndex.has(status)) {
          statusIndex.set(status, [])
        }
        statusIndex.get(status)!.push(index)
      })

      // Clear cache after CREATE
      cache = null
      console.log('Cache cleared after CREATE operation')

      return NextResponse.json({
        success: true,
        data: newRule,
        message: 'DSL rule created successfully'
      })
    }

    if (action === 'update') {
      // Update existing rule
      const ruleIndex = comprehensiveDSLRules.findIndex(r => r.id === rule.id)
      if (ruleIndex === -1) {
        return NextResponse.json(
          {
            success: false,
            error: 'Rule not found'
          },
          { status: 404 }
        )
      }

      comprehensiveDSLRules[ruleIndex] = {
        ...comprehensiveDSLRules[ruleIndex],
        ...rule,
        updatedAt: new Date().toISOString()
      }

      // Clear cache after UPDATE
      cache = null
      console.log('Cache cleared after UPDATE operation')

      return NextResponse.json({
        success: true,
        data: comprehensiveDSLRules[ruleIndex],
        message: 'DSL rule updated successfully'
      })
    }

    if (action === 'delete') {
      // Delete rule
      const ruleIndex = comprehensiveDSLRules.findIndex(r => r.id === rule.id)
      if (ruleIndex === -1) {
        return NextResponse.json(
          {
            success: false,
            error: 'Rule not found'
          },
          { status: 404 }
        )
      }

      comprehensiveDSLRules.splice(ruleIndex, 1)

      // Rebuild indices
      jurisdictionIndex.clear()
      domainIndex.clear()
      statusIndex.clear()

      comprehensiveDSLRules.forEach((rule, index) => {
        const jurisdiction = rule.knowledgeObject.jurisdiction
        if (!jurisdictionIndex.has(jurisdiction)) {
          jurisdictionIndex.set(jurisdiction, [])
        }
        jurisdictionIndex.get(jurisdiction)!.push(index)

        const domain = rule.knowledgeObject.category
        if (!domainIndex.has(domain)) {
          domainIndex.set(domain, [])
        }
        domainIndex.get(domain)!.push(index)

        const status = rule.status
        if (!statusIndex.has(status)) {
          statusIndex.set(status, [])
        }
        statusIndex.get(status)!.push(index)
      })

      // Clear cache after DELETE
      cache = null
      console.log('Cache cleared after DELETE operation')

      return NextResponse.json({
        success: true,
        message: 'DSL rule deleted successfully'
      })
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Invalid action'
      },
      { status: 400 }
    )
  } catch (error) {
    console.error('Error processing DSL rule:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process DSL rule',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}