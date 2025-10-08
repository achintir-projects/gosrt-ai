import { NextRequest, NextResponse } from 'next/server'

interface SandboxSession {
  id: string
  name: string
  regulatorId: string
  description?: string
  testData: string
  status: 'ACTIVE' | 'COMPLETED' | 'FAILED'
  results?: string
  coSigned: boolean
  createdAt: string
  updatedAt: string
}

interface SandboxResponse {
  success: boolean
  sessions?: SandboxSession[]
  session?: SandboxSession
  error?: string
  message?: string
}

// Mock sandbox sessions
const mockSessions: SandboxSession[] = [
  {
    id: 'sandbox-fatf-test-001',
    name: 'FATF Travel Rule Validation',
    regulatorId: 'fatf-regulator',
    description: 'Testing travel rule compliance across multiple jurisdictions',
    testData: JSON.stringify({
      testCases: [
        {
          id: 'tc-001',
          name: 'Cross-border remittance > $1000',
          input: {
            transaction_type: 'cross_border_remittance',
            amount: 1500,
            currency: 'USD',
            beneficiary_country: 'Non-Cooperative'
          },
          expected: 'TRAVEL_RULE_REQUIRED'
        },
        {
          id: 'tc-002',
          name: 'Domestic transaction < $1000',
          input: {
            transaction_type: 'domestic_transfer',
            amount: 500,
            currency: 'USD'
          },
          expected: 'NO_ACTION_REQUIRED'
        }
      ]
    }),
    status: 'ACTIVE',
    coSigned: false,
    createdAt: '2025-06-23T13:00:00Z',
    updatedAt: '2025-06-23T13:00:00Z'
  },
  {
    id: 'sandbox-aml-test-002',
    name: 'AML Pattern Detection',
    regulatorId: 'sec-regulator',
    description: 'Testing AML pattern detection with synthetic fraud data',
    testData: JSON.stringify({
      testCases: [
        {
          id: 'aml-001',
          name: 'Structuring pattern detection',
          input: {
            transactions: [
              { amount: 9500, timestamp: '2025-06-23T10:00:00Z' },
              { amount: 9600, timestamp: '2025-06-23T10:05:00Z' },
              { amount: 9400, timestamp: '2025-06-23T10:10:00Z' }
            ],
            total_amount: 28500,
            time_window: '15_minutes'
          },
          expected: 'STRUCTURING_SUSPICIOUS'
        }
      ]
    }),
    status: 'COMPLETED',
    results: JSON.stringify({
      passed: 8,
      failed: 1,
      total: 9,
      details: {
        'aml-001': {
          status: 'PASSED',
          confidence: 0.96,
          execution_time: 234
        }
      }
    }),
    coSigned: true,
    createdAt: '2025-06-23T12:00:00Z',
    updatedAt: '2025-06-23T14:00:00Z'
  },
  {
    id: 'sandbox-hipaa-test-003',
    name: 'HIPAA PHI Compliance',
    regulatorId: 'hhs-regulator',
    description: 'Testing PHI data handling and audit logging compliance',
    testData: JSON.stringify({
      testCases: [
        {
          id: 'phi-001',
          name: 'PHI data encryption test',
          input: {
            patient_data: {
              name: 'John Doe',
              ssn: '***-**-****',
              medical_records: 'encrypted_data_here'
            },
            operation: 'store_phi'
          },
          expected: 'ENCRYPTION_VALID'
        }
      ]
    }),
    status: 'FAILED',
    results: JSON.stringify({
      passed: 5,
      failed: 4,
      total: 9,
      error: 'Audit logging not properly implemented'
    }),
    coSigned: false,
    createdAt: '2025-06-23T11:00:00Z',
    updatedAt: '2025-06-23T15:00:00Z'
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const regulatorId = searchParams.get('regulatorId')
    const status = searchParams.get('status')

    let sessions = [...mockSessions]

    if (regulatorId) {
      sessions = sessions.filter(session => session.regulatorId === regulatorId)
    }

    if (status) {
      sessions = sessions.filter(session => session.status === status.toUpperCase())
    }

    return NextResponse.json<SandboxResponse>({
      success: true,
      sessions,
      message: `Retrieved ${sessions.length} sandbox sessions`
    })

  } catch (error) {
    console.error('Error fetching sandbox sessions:', error)
    return NextResponse.json<SandboxResponse>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, sessionId, testData } = body

    if (action === 'create') {
      const newSession: SandboxSession = {
        id: `sandbox-${Date.now()}`,
        name: body.name || 'New Sandbox Session',
        regulatorId: body.regulatorId || 'unknown-regulator',
        description: body.description,
        testData: JSON.stringify(testData || {}),
        status: 'ACTIVE',
        coSigned: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }

      mockSessions.push(newSession)

      return NextResponse.json<SandboxResponse>({
        success: true,
        session: newSession,
        message: `Sandbox session ${newSession.name} created successfully`
      })
    }

    if (action === 'execute') {
      const session = mockSessions.find(s => s.id === sessionId)
      
      if (!session) {
        return NextResponse.json<SandboxResponse>({
          success: false,
          error: 'Session not found'
        }, { status: 404 })
      }

      // Simulate test execution
      session.status = 'COMPLETED'
      session.results = JSON.stringify({
        passed: Math.floor(Math.random() * 8) + 2,
        failed: Math.floor(Math.random() * 3),
        total: 10,
        execution_time: Math.floor(Math.random() * 1000) + 500
      })
      session.updatedAt = new Date().toISOString()

      return NextResponse.json<SandboxResponse>({
        success: true,
        session,
        message: `Sandbox session ${session.name} executed successfully`
      })
    }

    if (action === 'co-sign') {
      const session = mockSessions.find(s => s.id === sessionId)
      
      if (!session) {
        return NextResponse.json<SandboxResponse>({
          success: false,
          error: 'Session not found'
        }, { status: 404 })
      }

      session.coSigned = true
      session.updatedAt = new Date().toISOString()

      return NextResponse.json<SandboxResponse>({
        success: true,
        session,
        message: `Sandbox session ${session.name} co-signed successfully`
      })
    }

    return NextResponse.json<SandboxResponse>({
      success: false,
      error: 'Invalid action'
    }, { status: 400 })

  } catch (error) {
    console.error('Error in sandbox operation:', error)
    return NextResponse.json<SandboxResponse>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}