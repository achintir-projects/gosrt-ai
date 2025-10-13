import { NextRequest, NextResponse } from 'next/server'

// In-memory storage for demo purposes
// In production, this would be a blockchain or other immutable storage
const immutableLog: Array<{
  id: string
  bundleHash: string
  timestamp: string
  previousHash: string
  metadata: Record<string, any>
}> = []

interface LogEntry {
  bundleHash: string
  metadata?: Record<string, any>
}

interface LogResponse {
  success: boolean
  entry?: {
    id: string
    bundleHash: string
    timestamp: string
    previousHash: string
    metadata: Record<string, any>
  }
  error?: string
  message?: string
}

export async function POST(request: NextRequest) {
  try {
    const body: LogEntry = await request.json()
    const { bundleHash, metadata = {} } = body

    if (!bundleHash) {
      return NextResponse.json<LogResponse>({
        success: false,
        error: 'Bundle hash is required'
      }, { status: 400 })
    }

    // Create new log entry
    const previousHash = immutableLog.length > 0 
      ? immutableLog[immutableLog.length - 1].bundleHash 
      : 'genesis'

    const entry = {
      id: `log_${immutableLog.length + 1}`,
      bundleHash,
      timestamp: new Date().toISOString(),
      previousHash,
      metadata: {
        ...metadata,
        index: immutableLog.length + 1
      }
    }

    immutableLog.push(entry)

    return NextResponse.json<LogResponse>({
      success: true,
      entry,
      message: 'Bundle hash successfully stored in immutable log'
    })

  } catch (error) {
    console.error('Error in immutable log storage:', error)
    return NextResponse.json<LogResponse>({
      success: false,
      error: 'Internal server error during log storage'
    }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const bundleHash = searchParams.get('bundleHash')
    const index = searchParams.get('index')

    if (bundleHash) {
      // Search for specific bundle hash
      const entry = immutableLog.find(entry => entry.bundleHash === bundleHash)
      
      if (!entry) {
        return NextResponse.json({
          success: false,
          error: 'Bundle hash not found in log'
        }, { status: 404 })
      }

      return NextResponse.json({
        success: true,
        entry
      })
    }

    if (index) {
      // Get entry by index
      const entryIndex = parseInt(index) - 1
      if (entryIndex < 0 || entryIndex >= immutableLog.length) {
        return NextResponse.json({
          success: false,
          error: 'Invalid log index'
        }, { status: 404 })
      }

      return NextResponse.json({
        success: true,
        entry: immutableLog[entryIndex]
      })
    }

    // Return all entries
    return NextResponse.json({
      success: true,
      entries: immutableLog,
      total: immutableLog.length
    })

  } catch (error) {
    console.error('Error in immutable log retrieval:', error)
    return NextResponse.json({
      success: false,
      error: 'Internal server error during log retrieval'
    }, { status: 500 })
  }
}

export async function HEAD(request: NextRequest) {
  try {
    // Return log integrity information
    const { searchParams } = new URL(request.url)
    const expectedHash = searchParams.get('verify')

    if (expectedHash) {
      // Verify log integrity up to a certain hash
      const entryIndex = immutableLog.findIndex(entry => entry.bundleHash === expectedHash)
      
      if (entryIndex === -1) {
        return new NextResponse(null, { status: 404 })
      }

      // Calculate integrity hash for entries up to this point
      const integrityHash = calculateIntegrityHash(immutableLog.slice(0, entryIndex + 1))
      
      return new NextResponse(null, { 
        status: 200,
        headers: {
          'X-Integrity-Hash': integrityHash,
          'X-Log-Length': immutableLog.length.toString(),
          'X-Verified-Index': (entryIndex + 1).toString()
        }
      })
    }

    return new NextResponse(null, { 
      status: 200,
      headers: {
        'X-Log-Length': immutableLog.length.toString(),
        'X-Genesis-Hash': immutableLog.length > 0 ? immutableLog[0].bundleHash : 'empty'
      }
    })

  } catch (error) {
    console.error('Error in log integrity check:', error)
    return new NextResponse(null, { status: 500 })
  }
}

function calculateIntegrityHash(entries: typeof immutableLog): string {
  // Simple hash calculation for demo
  // In production, this would use cryptographic hashing
  const logData = entries.map(entry => 
    `${entry.bundleHash}-${entry.timestamp}-${entry.previousHash}`
  ).join('|')
  
  return `integrity_${Buffer.from(logData).toString('hex').slice(0, 32)}`
}