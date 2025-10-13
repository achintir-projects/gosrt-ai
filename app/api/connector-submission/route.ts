import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'

interface ConnectorSubmission {
  name: string
  version: string
  description: string
  category: 'KYC' | 'Sanctions' | 'Chain Analytics' | 'Identity' | 'Compliance' | 'Other'
  publisher: string
  publisherEmail: string
  endpoints: string[]
  pricing: 'free' | 'premium' | 'enterprise'
  price?: number
  documentation: string
  examples: string[]
  code: string
  packageJson?: string
  readme?: string
  testCases?: string
}

interface CertificationRequest {
  connectorId: string
  testResults: any
  documentation: string
  securityReport: string
  performanceReport: string
  submittedAt: string
  status: 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED'
}

interface SubmissionResponse {
  success: boolean
  submissionId?: string
  connector?: any
  connectors?: any[]
  certification?: CertificationRequest | null
  error?: string
  message?: string
}

// Store submissions in memory (in production, use a database)
const submissions = new Map<string, any>()
const connectors = new Map<string, any>()

// Certification queue
const certificationQueue = new Map<string, CertificationRequest>()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, ...data } = body

    if (action === 'submit') {
      return await handleConnectorSubmission(data.submission)
    }

    if (action === 'certify') {
      return await handleCertificationRequest(data.certification)
    }

    if (action === 'approve') {
      return await handleApproval(data.connectorId, data.adminNotes)
    }

    if (action === 'reject') {
      return await handleRejection(data.connectorId, data.reason)
    }

    return NextResponse.json<SubmissionResponse>({
      success: false,
      error: 'Invalid action'
    }, { status: 400 })

  } catch (error) {
    console.error('Error in connector submission:', error)
    return NextResponse.json<SubmissionResponse>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}

async function handleConnectorSubmission(submission: ConnectorSubmission) {
  // Validate submission
  if (!submission.name || !submission.version || !submission.description) {
    return NextResponse.json<SubmissionResponse>({
      success: false,
      error: 'Missing required fields: name, version, description'
    }, { status: 400 })
  }

  // Generate submission ID
  const submissionId = `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  
  // Create connector object
  const connector = {
    id: `connector_${submission.name.toLowerCase().replace(/\s+/g, '_')}_${submission.version.replace(/\./g, '_')}`,
    ...submission,
    status: 'SUBMITTED',
    submittedAt: new Date().toISOString(),
    submissionId,
    rating: 0,
    downloads: 0,
    isCertified: false,
    lastUpdated: new Date().toISOString().split('T')[0]
  }

  // Store submission
  submissions.set(submissionId, {
    ...connector,
    code: submission.code,
    packageJson: submission.packageJson,
    readme: submission.readme,
    testCases: submission.testCases
  })

  // Store connector (initially not certified)
  connectors.set(connector.id, connector)

  // Auto-start certification process (simplified)
  await startCertificationProcess(connector.id, submissionId)

  return NextResponse.json<SubmissionResponse>({
    success: true,
    submissionId,
    connector,
    message: 'Connector submitted successfully. Certification process initiated.'
  })
}

async function handleCertificationRequest(certification: CertificationRequest) {
  const { connectorId, testResults, documentation, securityReport, performanceReport } = certification
  
  if (!connectors.has(connectorId)) {
    return NextResponse.json<SubmissionResponse>({
      success: false,
      error: 'Connector not found'
    }, { status: 404 })
  }

  // Add to certification queue
  certificationQueue.set(connectorId, {
    connectorId,
    testResults,
    documentation,
    securityReport,
    performanceReport,
    submittedAt: new Date().toISOString(),
    status: 'PENDING_REVIEW'
  })

  return NextResponse.json<SubmissionResponse>({
    success: true,
    message: 'Certification request submitted for review'
  })
}

async function handleApproval(connectorId: string, adminNotes: string) {
  if (!connectors.has(connectorId)) {
    return NextResponse.json<SubmissionResponse>({
      success: false,
      error: 'Connector not found'
    }, { status: 404 })
  }

  const connector = connectors.get(connectorId)
  connector.status = 'ACTIVE'
  connector.isCertified = true
  connector.certifiedAt = new Date().toISOString()
  connector.adminNotes = adminNotes

  // Update connector in storage
  connectors.set(connectorId, connector)

  return NextResponse.json<SubmissionResponse>({
    success: true,
    connector,
    message: 'Connector approved and certified successfully'
  })
}

async function handleRejection(connectorId: string, reason: string) {
  if (!connectors.has(connectorId)) {
    return NextResponse.json<SubmissionResponse>({
      success: false,
      error: 'Connector not found'
    }, { status: 404 })
  }

  const connector = connectors.get(connectorId)
  connector.status = 'REJECTED'
  connector.rejectedAt = new Date().toISOString()
  connector.rejectionReason = reason

  // Update connector in storage
  connectors.set(connectorId, connector)

  return NextResponse.json<SubmissionResponse>({
    success: true,
    connector,
    message: 'Connector rejected'
  })
}

async function startCertificationProcess(connectorId: string, submissionId: string) {
  // Simulate automated certification process
  setTimeout(async () => {
    try {
      // Run automated tests (simplified)
      const testResults = {
        passed: true,
        totalTests: 15,
        passedTests: 15,
        failedTests: 0,
        coverage: 85,
        score: 92
      }

      // Generate security report (simplified)
      const securityReport = {
        vulnerabilities: [],
        score: 95,
        recommendations: ['Add input validation', 'Implement rate limiting']
      }

      // Generate performance report (simplified)
      const performanceReport = {
        responseTime: 120,
        throughput: 1000,
        memoryUsage: 'low',
        score: 88
      }

      // Create certification request
      const certification: CertificationRequest = {
        connectorId,
        testResults,
        documentation: 'Automated documentation review passed',
        securityReport: JSON.stringify(securityReport),
        performanceReport: JSON.stringify(performanceReport),
        submittedAt: new Date().toISOString(),
        status: 'PENDING_REVIEW'
      }

      // Add to certification queue
      certificationQueue.set(connectorId, {
        ...certification,
        submittedAt: new Date().toISOString(),
        status: 'PENDING_REVIEW'
      })

      console.log(`Certification process completed for connector ${connectorId}`)
    } catch (error) {
      console.error('Certification process failed:', error)
    }
  }, 5000) // Simulate 5-second certification process
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const action = searchParams.get('action')
    const connectorId = searchParams.get('connectorId')

    if (action === 'status' && connectorId) {
      const connector = connectors.get(connectorId)
      if (!connector) {
        return NextResponse.json<SubmissionResponse>({
          success: false,
          error: 'Connector not found'
        }, { status: 404 })
      }

      const certification = certificationQueue.get(connectorId)
      
      return NextResponse.json<SubmissionResponse>({
        success: true,
        connector,
        certification: certification || null,
        message: 'Connector status retrieved'
      })
    }

    if (action === 'list') {
      const status = searchParams.get('status') || 'ALL'
      const category = searchParams.get('category')
      
      let connectorList = Array.from(connectors.values())
      
      if (status !== 'ALL') {
        connectorList = connectorList.filter(c => c.status === status)
      }
      
      if (category) {
        connectorList = connectorList.filter(c => c.category === category)
      }

      return NextResponse.json<SubmissionResponse>({
        success: true,
        connectors: connectorList,
        message: `Retrieved ${connectorList.length} connectors`
      })
    }

    // Return all active connectors by default
    const activeConnectors = Array.from(connectors.values()).filter(c => c.status === 'ACTIVE')
    
    return NextResponse.json<SubmissionResponse>({
      success: true,
      connectors: activeConnectors,
      message: `Retrieved ${activeConnectors.length} active connectors`
    })

  } catch (error) {
    console.error('Error fetching connectors:', error)
    return NextResponse.json<SubmissionResponse>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}