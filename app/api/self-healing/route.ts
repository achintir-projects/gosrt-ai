import { NextRequest, NextResponse } from 'next/server'

interface RuleVersion {
  id: string
  dslRuleId: string
  version: string
  code: string
  status: 'CHAMPION' | 'CHALLENGER' | 'ROLLED_BACK'
  testResults?: string
  isActive: boolean
  rollbackReason?: string
  createdAt: string
  updatedAt: string
}

interface SelfHealingResponse {
  success: boolean
  versions?: RuleVersion[]
  version?: RuleVersion
  error?: string
  message?: string
}

// Mock rule versions
const mockRuleVersions: RuleVersion[] = [
  {
    id: 'rule-version-001',
    dslRuleId: 'dsl-aml-travel-rule',
    version: '1.0.0',
    code: 'rule: aml_travel_rule_v1\\njurisdiction: GLOBAL\\ndomain: PAYMENTS\\nwhen:\\n  - input.transaction_type == "cross_border_remittance"\\n  - input.amount > 1000\\nthen:\\n  - flag: "TRAVEL_RULE_REQUIRED"',
    status: 'CHAMPION',
    testResults: JSON.stringify({
      passed: 15,
      failed: 0,
      total: 15,
      confidence: 0.98
    }),
    isActive: true,
    createdAt: '2025-06-23T08:00:00Z',
    updatedAt: '2025-06-23T08:00:00Z'
  },
  {
    id: 'rule-version-002',
    dslRuleId: 'dsl-aml-travel-rule',
    version: '1.1.0',
    code: 'rule: aml_travel_rule_v1_1\\njurisdiction: GLOBAL\\ndomain: PAYMENTS\\nwhen:\\n  - input.transaction_type == "cross_border_remittance"\\n  - input.amount > 800\\n  - input.currency in ["USD", "EUR", "GBP"]\\nthen:\\n  - flag: "TRAVEL_RULE_REQUIRED"\\n  - require: "enhanced_verification"',
    status: 'CHALLENGER',
    testResults: JSON.stringify({
      passed: 14,
      failed: 1,
      total: 15,
      confidence: 0.92,
      failure_reason: 'False positive on low-value transactions'
    }),
    isActive: false,
    createdAt: '2025-06-23T10:00:00Z',
    updatedAt: '2025-06-23T10:00:00Z'
  },
  {
    id: 'rule-version-003',
    dslRuleId: 'dsl-kyc-verification',
    version: '2.0.0',
    code: 'rule: kyc_verification_v2\\njurisdiction: US\\ndomain: BANKING\\nwhen:\\n  - input.customer_type == "new"\\n  - input.risk_score > 0.7\\nthen:\\n  - flag: "ENHANCED_DUE_DILIGENCE_REQUIRED"',
    status: 'ROLLED_BACK',
    testResults: JSON.stringify({
      passed: 8,
      failed: 7,
      total: 15,
      confidence: 0.45
    }),
    isActive: false,
    rollbackReason: 'High failure rate in production environment',
    createdAt: '2025-06-23T09:00:00Z',
    updatedAt: '2025-06-23T11:00:00Z'
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const dslRuleId = searchParams.get('dslRuleId')
    const status = searchParams.get('status')

    let versions = [...mockRuleVersions]

    if (dslRuleId) {
      versions = versions.filter(version => version.dslRuleId === dslRuleId)
    }

    if (status) {
      versions = versions.filter(version => version.status === status.toUpperCase())
    }

    return NextResponse.json<SelfHealingResponse>({
      success: true,
      versions,
      message: `Retrieved ${versions.length} rule versions`
    })

  } catch (error) {
    console.error('Error fetching rule versions:', error)
    return NextResponse.json<SelfHealingResponse>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, versionId, rollbackReason } = body

    if (action === 'promote') {
      const version = mockRuleVersions.find(v => v.id === versionId)
      
      if (!version) {
        return NextResponse.json<SelfHealingResponse>({
          success: false,
          error: 'Version not found'
        }, { status: 404 })
      }

      // Promote challenger to champion
      const currentChampion = mockRuleVersions.find(v => 
        v.dslRuleId === version.dslRuleId && v.status === 'CHAMPION'
      )
      
      if (currentChampion) {
        currentChampion.status = 'ROLLED_BACK'
        currentChampion.isActive = false
        currentChampion.rollbackReason = 'Replaced by newer version'
        currentChampion.updatedAt = new Date().toISOString()
      }

      version.status = 'CHAMPION'
      version.isActive = true
      version.updatedAt = new Date().toISOString()

      return NextResponse.json<SelfHealingResponse>({
        success: true,
        version,
        message: `Rule version ${version.version} promoted to champion successfully`
      })
    }

    if (action === 'rollback') {
      const version = mockRuleVersions.find(v => v.id === versionId)
      
      if (!version) {
        return NextResponse.json<SelfHealingResponse>({
          success: false,
          error: 'Version not found'
        }, { status: 404 })
      }

      // Find and rollback to previous champion
      const previousChampion = mockRuleVersions.find(v => 
        v.dslRuleId === version.dslRuleId && 
        v.status === 'CHAMPION' && 
        v.id !== version.id
      )
      
      if (previousChampion) {
        previousChampion.status = 'CHAMPION'
        previousChampion.isActive = true
        previousChampion.updatedAt = new Date().toISOString()
      }

      version.status = 'ROLLED_BACK'
      version.isActive = false
      version.rollbackReason = rollbackReason || 'Manual rollback initiated'
      version.updatedAt = new Date().toISOString()

      return NextResponse.json<SelfHealingResponse>({
        success: true,
        version,
        message: `Rule version ${version.version} rolled back successfully`
      })
    }

    if (action === 'create-challenger') {
      const newVersion: RuleVersion = {
        id: `rule-version-${Date.now()}`,
        dslRuleId: body.dslRuleId,
        version: body.version,
        code: body.code,
        status: 'CHALLENGER',
        testResults: body.testResults,
        isActive: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }

      mockRuleVersions.push(newVersion)

      return NextResponse.json<SelfHealingResponse>({
        success: true,
        version: newVersion,
        message: `Challenger version ${newVersion.version} created successfully`
      })
    }

    return NextResponse.json<SelfHealingResponse>({
      success: false,
      error: 'Invalid action'
    }, { status: 400 })

  } catch (error) {
    console.error('Error in self-healing operation:', error)
    return NextResponse.json<SelfHealingResponse>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}