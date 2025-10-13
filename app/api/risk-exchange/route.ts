import { NextRequest, NextResponse } from 'next/server'

interface RiskSignal {
  id: string
  signalType: 'FRAUD' | 'AML' | 'COMPLIANCE_VIOLATION'
  category: string
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  confidence: number
  dataHash: string
  metadata: string
  contributorId: string
  verified: boolean
  verificationCount: number
  createdAt: string
  updatedAt: string
}

interface ContributorProfile {
  id: string
  name: string
  organization?: string
  tier: 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM' | 'DIAMOND'
  reputationScore: number
  signalsContributed: number
  verificationAccuracy: number
  status: 'ACTIVE' | 'SUSPENDED' | 'VERIFIED'
  createdAt: string
  updatedAt: string
}

interface IncentiveLedger {
  id: string
  contributorId: string
  type: 'SIGNAL_BONUS' | 'VERIFICATION_REWARD' | 'MONTHLY_BONUS'
  amount: number
  description: string
  referenceId?: string
  createdAt: string
}

interface RiskExchangeResponse {
  success: boolean
  signals?: RiskSignal[]
  signal?: RiskSignal
  contributors?: ContributorProfile[]
  contributor?: ContributorProfile
  incentives?: IncentiveLedger[]
  error?: string
  message?: string
}

// Mock risk signals
const mockRiskSignals: RiskSignal[] = [
  {
    id: 'risk-signal-001',
    signalType: 'FRAUD',
    category: 'SYNTHETIC_IDENTITY',
    severity: 'HIGH',
    confidence: 0.92,
    dataHash: 'sha256:abc123...',
    metadata: JSON.stringify({
      jurisdiction: 'US',
      transaction_amount: 15000,
      risk_indicators: ['synthetic_ssn', 'rapid_credit_buildup'],
      timestamp: '2025-06-23T10:00:00Z'
    }),
    contributorId: 'bank-of-america',
    verified: true,
    verificationCount: 12,
    createdAt: '2025-06-23T10:00:00Z',
    updatedAt: '2025-06-23T10:15:00Z'
  },
  {
    id: 'risk-signal-002',
    signalType: 'AML',
    category: 'STRUCTURING',
    severity: 'MEDIUM',
    confidence: 0.87,
    dataHash: 'sha256:def456...',
    metadata: JSON.stringify({
      jurisdiction: 'UK',
      transaction_pattern: 'multiple_small_transactions',
      total_amount: 28500,
      time_window: '2_hours',
      risk_indicators: ['structuring_behavior', 'rapid_sequence']
    }),
    contributorId: 'hsbc',
    verified: true,
    verificationCount: 8,
    createdAt: '2025-06-23T11:00:00Z',
    updatedAt: '2025-06-23T11:20:00Z'
  },
  {
    id: 'risk-signal-003',
    signalType: 'COMPLIANCE_VIOLATION',
    category: 'DATA_PRIVACY',
    severity: 'CRITICAL',
    confidence: 0.95,
    dataHash: 'sha256:ghi789...',
    metadata: JSON.stringify({
      jurisdiction: 'EU',
      violation_type: 'GDPR_BREACH',
      affected_records: 50000,
      data_types: ['PII', 'FINANCIAL_DATA'],
      risk_indicators: 'unauthorized_data_access'
    }),
    contributorId: 'jpmorgan-chase',
    verified: false,
    verificationCount: 3,
    createdAt: '2025-06-23T12:00:00Z',
    updatedAt: '2025-06-23T12:00:00Z'
  },
  {
    id: 'risk-signal-004',
    signalType: 'FRAUD',
    category: 'ACCOUNT_TAKEOVER',
    severity: 'HIGH',
    confidence: 0.89,
    dataHash: 'sha256:jkl012...',
    metadata: JSON.stringify({
      jurisdiction: 'GLOBAL',
      attack_vector: 'credential_stuffing',
      affected_accounts: 250,
      risk_indicators: ['unusual_login_patterns', 'geographic_anomaly']
    }),
    contributorId: 'citibank',
    verified: true,
    verificationCount: 15,
    createdAt: '2025-06-23T13:00:00Z',
    updatedAt: '2025-06-23T13:30:00Z'
  }
]

// Mock contributor profiles
const mockContributors: ContributorProfile[] = [
  {
    id: 'bank-of-america',
    name: 'Bank of America',
    organization: 'Bank of America Corporation',
    tier: 'DIAMOND',
    reputationScore: 98.5,
    signalsContributed: 234,
    verificationAccuracy: 0.96,
    status: 'VERIFIED',
    createdAt: '2025-06-23T08:00:00Z',
    updatedAt: '2025-06-23T08:00:00Z'
  },
  {
    id: 'hsbc',
    name: 'HSBC',
    organization: 'HSBC Holdings plc',
    tier: 'PLATINUM',
    reputationScore: 94.2,
    signalsContributed: 189,
    verificationAccuracy: 0.93,
    status: 'VERIFIED',
    createdAt: '2025-06-23T08:30:00Z',
    updatedAt: '2025-06-23T08:30:00Z'
  },
  {
    id: 'jpmorgan-chase',
    name: 'JPMorgan Chase',
    organization: 'JPMorgan Chase & Co.',
    tier: 'GOLD',
    reputationScore: 91.8,
    signalsContributed: 156,
    verificationAccuracy: 0.91,
    status: 'ACTIVE',
    createdAt: '2025-06-23T09:00:00Z',
    updatedAt: '2025-06-23T09:00:00Z'
  },
  {
    id: 'citibank',
    name: 'Citibank',
    organization: 'Citigroup Inc.',
    tier: 'SILVER',
    reputationScore: 87.3,
    signalsContributed: 98,
    verificationAccuracy: 0.88,
    status: 'ACTIVE',
    createdAt: '2025-06-23T09:30:00Z',
    updatedAt: '2025-06-23T09:30:00Z'
  }
]

// Mock incentive ledger
const mockIncentives: IncentiveLedger[] = [
  {
    id: 'incentive-001',
    contributorId: 'bank-of-america',
    type: 'SIGNAL_BONUS',
    amount: 100,
    description: 'Bonus for high-confidence fraud signal',
    referenceId: 'risk-signal-001',
    createdAt: '2025-06-23T10:15:00Z'
  },
  {
    id: 'incentive-002',
    contributorId: 'hsbc',
    type: 'VERIFICATION_REWARD',
    amount: 50,
    description: 'Reward for verifying AML signal',
    referenceId: 'risk-signal-002',
    createdAt: '2025-06-23T11:20:00Z'
  },
  {
    id: 'incentive-003',
    contributorId: 'jpmorgan-chase',
    type: 'MONTHLY_BONUS',
    amount: 200,
    description: 'Monthly contribution bonus',
    createdAt: '2025-06-23T12:00:00Z'
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const signalType = searchParams.get('signalType')
    const contributorId = searchParams.get('contributorId')
    const tier = searchParams.get('tier')

    if (contributorId) {
      // Return contributor profile
      const contributor = mockContributors.find(c => c.id === contributorId)
      const contributorIncentives = mockIncentives.filter(i => i.contributorId === contributorId)
      
      return NextResponse.json<RiskExchangeResponse>({
        success: true,
        contributor,
        incentives: contributorIncentives,
        message: `Retrieved contributor profile for ${contributor?.name}`
      })
    }

    if (tier) {
      // Return contributors by tier
      const contributors = mockContributors.filter(c => c.tier === tier.toUpperCase())
      
      return NextResponse.json<RiskExchangeResponse>({
        success: true,
        contributors,
        message: `Retrieved ${contributors.length} ${tier} tier contributors`
      })
    }

    // Return risk signals
    let signals = [...mockRiskSignals]

    if (signalType) {
      signals = signals.filter(signal => signal.signalType === signalType.toUpperCase())
    }

    return NextResponse.json<RiskExchangeResponse>({
      success: true,
      signals,
      message: `Retrieved ${signals.length} risk signals`
    })

  } catch (error) {
    console.error('Error fetching risk exchange data:', error)
    return NextResponse.json<RiskExchangeResponse>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, signalData, contributorId } = body

    if (action === 'submit-signal') {
      const newSignal: RiskSignal = {
        id: `risk-signal-${Date.now()}`,
        signalType: signalData.signalType,
        category: signalData.category,
        severity: signalData.severity,
        confidence: signalData.confidence,
        dataHash: `sha256:${Math.random().toString(36).substring(7)}`,
        metadata: JSON.stringify(signalData.metadata || {}),
        contributorId: signalData.contributorId || 'anonymous',
        verified: false,
        verificationCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }

      mockRiskSignals.push(newSignal)

      // Update contributor stats
      const contributor = mockContributors.find(c => c.id === newSignal.contributorId)
      if (contributor) {
        contributor.signalsContributed += 1
        contributor.updatedAt = new Date().toISOString()
      }

      return NextResponse.json<RiskExchangeResponse>({
        success: true,
        signal: newSignal,
        message: `Risk signal submitted successfully`
      })
    }

    if (action === 'verify-signal') {
      const signalId = body.signalId
      const signal = mockRiskSignals.find(s => s.id === signalId)
      
      if (!signal) {
        return NextResponse.json<RiskExchangeResponse>({
          success: false,
          error: 'Signal not found'
        }, { status: 404 })
      }

      signal.verified = true
      signal.verificationCount += 1
      signal.updatedAt = new Date().toISOString()

      // Award incentive
      const incentive: IncentiveLedger = {
        id: `incentive-${Date.now()}`,
        contributorId: body.verifierId || 'system',
        type: 'VERIFICATION_REWARD',
        amount: 25,
        description: `Reward for verifying ${signal.signalType} signal`,
        referenceId: signalId,
        createdAt: new Date().toISOString()
      }

      mockIncentives.push(incentive)

      return NextResponse.json<RiskExchangeResponse>({
        success: true,
        signal,
        incentives: [incentive],
        message: `Risk signal verified successfully`
      })
    }

    return NextResponse.json<RiskExchangeResponse>({
      success: false,
      error: 'Invalid action'
    }, { status: 400 })

  } catch (error) {
    console.error('Error in risk exchange operation:', error)
    return NextResponse.json<RiskExchangeResponse>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}