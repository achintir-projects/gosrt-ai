import { NextRequest, NextResponse } from 'next/server'

interface ChaosTest {
  id: string
  name: string
  type: 'FAULT_INJECTION' | 'ADVERSARIAL' | 'LOAD_TEST'
  target: string
  parameters: string
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED'
  results?: string
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  createdAt: string
  updatedAt: string
}

interface FraudMutation {
  id: string
  name: string
  category: 'SYNTHETIC_FRAUD' | 'KYC_SPOOFING' | 'AML_LAYERING'
  pattern: string
  description?: string
  detectionRules: string
  difficulty: 'EASY' | 'MEDIUM' | 'HARD'
  createdAt: string
  updatedAt: string
}

interface ChaosResponse {
  success: boolean
  tests?: ChaosTest[]
  test?: ChaosTest
  mutations?: FraudMutation[]
  mutation?: FraudMutation
  results?: any
  error?: string
  message?: string
}

// Mock chaos tests
const mockChaosTests: ChaosTest[] = [
  {
    id: 'chaos-test-001',
    name: 'Database Connection Failure',
    type: 'FAULT_INJECTION',
    target: 'database-service',
    parameters: JSON.stringify({
      fault_type: 'connection_timeout',
      duration: 30000,
      timeout_ms: 5000
    }),
    status: 'COMPLETED',
    results: JSON.stringify({
      system_resilience: 'HIGH',
      recovery_time: 2800,
      data_integrity: 'MAINTAINED',
      impact: 'MINIMAL'
    }),
    severity: 'MEDIUM',
    createdAt: '2025-06-23T08:00:00Z',
    updatedAt: '2025-06-23T08:05:00Z'
  },
  {
    id: 'chaos-test-002',
    name: 'API Rate Limiting Test',
    type: 'LOAD_TEST',
    target: 'compliance-api',
    parameters: JSON.stringify({
      requests_per_second: 1000,
      duration: 60000,
      expected_response_time: 500
    }),
    status: 'RUNNING',
    severity: 'HIGH',
    createdAt: '2025-06-23T09:00:00Z',
    updatedAt: '2025-06-23T09:00:00Z'
  },
  {
    id: 'chaos-test-003',
    name: 'Adversarial Input Attack',
    type: 'ADVERSARIAL',
    target: 'ml-model',
    parameters: JSON.stringify({
      attack_type: 'evasion_attack',
      perturbation_strength: 0.1,
      target_confidence: 0.95
    }),
    status: 'PENDING',
    severity: 'CRITICAL',
    createdAt: '2025-06-23T10:00:00Z',
    updatedAt: '2025-06-23T10:00:00Z'
  }
]

// Mock fraud mutations
const mockFraudMutations: FraudMutation[] = [
  {
    id: 'fraud-mutation-001',
    name: 'Synthetic Identity Fraud',
    category: 'SYNTHETIC_FRAUD',
    pattern: JSON.stringify({
      characteristics: {
        name: 'Generated synthetic name',
        ssn: 'Fabricated SSN',
        address: 'Mail drop address',
        credit_history: 'Thin file with rapid buildup'
      },
      detection_indicators: [
        'name_address_mismatch',
        'ssn_validation_failure',
        'rapid_credit_score_increase'
      ]
    }),
    description: 'Creates completely fabricated identities using real and synthetic information',
    detectionRules: JSON.stringify({
      rules: [
        {
          name: 'synthetic_identity_detection',
          conditions: [
            'ssn_validation_score < 0.7',
            'address_verification_score < 0.6',
            'credit_history_age < 90'
          ],
          action: 'FLAG_FOR_REVIEW'
        }
      ]
    }),
    difficulty: 'MEDIUM',
    createdAt: '2025-06-23T08:00:00Z',
    updatedAt: '2025-06-23T08:00:00Z'
  },
  {
    id: 'fraud-mutation-002',
    name: 'KYC Document Spoofing',
    category: 'KYC_SPOOFING',
    pattern: JSON.stringify({
      techniques: [
        'photoshop_alteration',
        'digital_manipulation',
        'template_reuse'
      ],
      target_documents: [
        'passport',
        'driver_license',
        'utility_bill'
      ]
    }),
    description: 'Alters or fabricates KYC documents to bypass identity verification',
    detectionRules: JSON.stringify({
      rules: [
        {
          name: 'document_spoofing_detection',
          conditions: [
            'document_authenticity_score < 0.8',
            'digital_tampering_detected',
            'metadata_analysis_suspicious'
          ],
          action: 'REJECT_AND_FLAG'
        }
      ]
    }),
    difficulty: 'HARD',
    createdAt: '2025-06-23T09:00:00Z',
    updatedAt: '2025-06-23T09:00:00Z'
  },
  {
    id: 'fraud-mutation-003',
    name: 'AML Structuring',
    category: 'AML_LAYERING',
    pattern: JSON.stringify({
      structuring_pattern: {
        transaction_sizes: ['9500', '9800', '9200'],
        time_intervals: ['5-10_minutes'],
        currency_types: ['USD'],
        geographic_pattern: 'single_branch_multiple_transactions'
      },
      layering_technique: [
        'breaking_large_amounts',
        'multiple_small_transactions',
        'short_time_intervals'
      ]
    }),
    description: 'Breaks large transactions into smaller amounts to avoid reporting thresholds',
    detectionRules: JSON.stringify({
      rules: [
        {
          name: 'structuring_detection',
          conditions: [
            'transaction_count_24h > 3',
            'average_amount < 10000',
            'total_amount_24h > 25000',
            'time_between_transactions < 600'
          ],
          action: 'FLAG_SUSPICIOUS_ACTIVITY'
        }
      ]
    }),
    difficulty: 'EASY',
    createdAt: '2025-06-23T10:00:00Z',
    updatedAt: '2025-06-23T10:00:00Z'
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const target = searchParams.get('target')
    const category = searchParams.get('category')

    if (category) {
      // Return fraud mutations
      let mutations = [...mockFraudMutations]
      
      if (category) {
        mutations = mutations.filter(mutation => mutation.category === category.toUpperCase().replace(' ', '_'))
      }

      return NextResponse.json<ChaosResponse>({
        success: true,
        mutations,
        message: `Retrieved ${mutations.length} fraud mutations`
      })
    }

    // Return chaos tests
    let tests = [...mockChaosTests]

    if (type) {
      tests = tests.filter(test => test.type === type.toUpperCase().replace(' ', '_'))
    }

    if (target) {
      tests = tests.filter(test => test.target === target)
    }

    return NextResponse.json<ChaosResponse>({
      success: true,
      tests,
      message: `Retrieved ${tests.length} chaos tests`
    })

  } catch (error) {
    console.error('Error fetching chaos data:', error)
    return NextResponse.json<ChaosResponse>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, testId, mutationId, testData } = body

    if (action === 'execute-test') {
      const test = mockChaosTests.find(t => t.id === testId)
      
      if (!test) {
        return NextResponse.json<ChaosResponse>({
          success: false,
          error: 'Test not found'
        }, { status: 404 })
      }

      // Simulate test execution
      test.status = 'RUNNING'
      test.updatedAt = new Date().toISOString()

      setTimeout(() => {
        test.status = 'COMPLETED'
        test.results = JSON.stringify({
          passed: Math.floor(Math.random() * 8) + 7,
          failed: Math.floor(Math.random() * 3),
          total: 10,
          execution_time: Math.floor(Math.random() * 5000) + 1000,
          resilience_score: Math.floor(Math.random() * 30) + 70
        })
        test.updatedAt = new Date().toISOString()
      }, 3000)

      return NextResponse.json<ChaosResponse>({
        success: true,
        test,
        message: `Chaos test ${test.name} started successfully`
      })
    }

    if (action === 'apply-mutation') {
      const mutation = mockFraudMutations.find(m => m.id === mutationId)
      
      if (!mutation) {
        return NextResponse.json<ChaosResponse>({
          success: false,
          error: 'Mutation not found'
        }, { status: 404 })
      }

      // Simulate mutation application
      const results = {
        mutation_applied: true,
        detection_triggered: Math.random() > 0.3,
        confidence_score: Math.random() * 0.4 + 0.6,
        execution_time: Math.floor(Math.random() * 2000) + 500
      }

      return NextResponse.json<ChaosResponse>({
        success: true,
        mutation,
        message: `Fraud mutation ${mutation.name} applied successfully`,
        results
      })
    }

    if (action === 'create-test') {
      const newTest: ChaosTest = {
        id: `chaos-test-${Date.now()}`,
        name: body.name,
        type: body.type,
        target: body.target,
        parameters: JSON.stringify(body.parameters || {}),
        status: 'PENDING',
        severity: body.severity || 'MEDIUM',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }

      mockChaosTests.push(newTest)

      return NextResponse.json<ChaosResponse>({
        success: true,
        test: newTest,
        message: `Chaos test ${newTest.name} created successfully`
      })
    }

    return NextResponse.json<ChaosResponse>({
      success: false,
      error: 'Invalid action'
    }, { status: 400 })

  } catch (error) {
    console.error('Error in chaos operation:', error)
    return NextResponse.json<ChaosResponse>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}