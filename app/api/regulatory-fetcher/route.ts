import { NextRequest, NextResponse } from 'next/server'

interface RegulatoryFeed {
  id: string
  name: string
  type: 'FATF' | 'ESMA' | 'SEC' | 'CBUAE' | 'MAS' | 'FCA'
  url: string
  lastSync: string
  status: 'active' | 'error' | 'syncing'
  trustTier: 'T0' | 'T1' | 'T2'
  updateFrequency: string
  coverage: string[]
}

interface SyncResponse {
  success: boolean
  feeds?: RegulatoryFeed[]
  error?: string
  message?: string
}

// Mock regulatory feeds data
const mockFeeds: RegulatoryFeed[] = [
  {
    id: 'fatf_feed',
    name: 'FATF Recommendations',
    type: 'FATF',
    url: 'https://www.fatf-gafi.org/api/recommendations',
    lastSync: '2025-06-23T08:00:00Z',
    status: 'active',
    trustTier: 'T0',
    updateFrequency: 'daily',
    coverage: ['Global', 'AML', 'CFT']
  },
  {
    id: 'esma_feed',
    name: 'ESMA Regulations',
    type: 'ESMA',
    url: 'https://www.esma.europa.eu/api/regulations',
    lastSync: '2025-06-23T09:00:00Z',
    status: 'active',
    trustTier: 'T0',
    updateFrequency: 'daily',
    coverage: ['EU', 'Securities', 'Markets']
  },
  {
    id: 'sec_feed',
    name: 'SEC Regulations',
    type: 'SEC',
    url: 'https://www.sec.gov/api/regulations',
    lastSync: '2025-06-23T07:30:00Z',
    status: 'active',
    trustTier: 'T0',
    updateFrequency: 'daily',
    coverage: ['US', 'Securities', 'Enforcement']
  },
  {
    id: 'cbuae_feed',
    name: 'CBUAE Regulations',
    type: 'CBUAE',
    url: 'https://www.centralbank.ae/api/regulations',
    lastSync: '2025-06-23T08:30:00Z',
    status: 'active',
    trustTier: 'T0',
    updateFrequency: 'daily',
    coverage: ['UAE', 'Banking', 'Fintech']
  },
  {
    id: 'mas_feed',
    name: 'MAS Regulations',
    type: 'MAS',
    url: 'https://www.mas.gov.sg/api/regulations',
    lastSync: '2025-06-23T09:30:00Z',
    status: 'active',
    trustTier: 'T0',
    updateFrequency: 'daily',
    coverage: ['Singapore', 'Banking', 'Fintech']
  },
  {
    id: 'fca_feed',
    name: 'FCA Handbook',
    type: 'FCA',
    url: 'https://www.fca.org.uk/api/handbook',
    lastSync: '2025-06-23T10:00:00Z',
    status: 'active',
    trustTier: 'T0',
    updateFrequency: 'daily',
    coverage: ['UK', 'Conduct', 'Prudential']
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const feedType = searchParams.get('type')
    const trustTier = searchParams.get('trustTier')

    let feeds = [...mockFeeds]

    if (feedType) {
      feeds = feeds.filter(feed => feed.type === feedType)
    }

    if (trustTier) {
      feeds = feeds.filter(feed => feed.trustTier === trustTier)
    }

    return NextResponse.json<SyncResponse>({
      success: true,
      feeds,
      message: `Retrieved ${feeds.length} regulatory feeds`
    })

  } catch (error) {
    console.error('Error fetching regulatory feeds:', error)
    return NextResponse.json<SyncResponse>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, feedId } = body

    if (action === 'sync') {
      // Simulate feed synchronization
      const feedIndex = mockFeeds.findIndex(feed => feed.id === feedId)
      
      if (feedIndex === -1) {
        return NextResponse.json<SyncResponse>({
          success: false,
          error: 'Feed not found'
        }, { status: 404 })
      }

      // Update feed status to syncing
      mockFeeds[feedIndex].status = 'syncing'
      
      // Simulate sync process
      setTimeout(() => {
        mockFeeds[feedIndex].status = 'active'
        mockFeeds[feedIndex].lastSync = new Date().toISOString()
      }, 3000)

      return NextResponse.json<SyncResponse>({
        success: true,
        feeds: mockFeeds,
        message: `Feed ${feedId} synchronization started`
      })
    }

    if (action === 'sync_all') {
      // Sync all feeds
      mockFeeds.forEach(feed => {
        feed.status = 'syncing'
      })

      setTimeout(() => {
        mockFeeds.forEach(feed => {
          feed.status = 'active'
          feed.lastSync = new Date().toISOString()
        })
      }, 5000)

      return NextResponse.json<SyncResponse>({
        success: true,
        feeds: mockFeeds,
        message: 'All feeds synchronization started'
      })
    }

    return NextResponse.json<SyncResponse>({
      success: false,
      error: 'Invalid action'
    }, { status: 400 })

  } catch (error) {
    console.error('Error in regulatory feed sync:', error)
    return NextResponse.json<SyncResponse>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}

// Helper function to get trust tier description
function getTrustTierDescription(tier: string): string {
  switch (tier) {
    case 'T0':
      return 'Official Government Gazette - Highest trust level, direct from regulatory authorities'
    case 'T1':
      return 'Regulatory Agency - Official publications from regulatory bodies'
    case 'T2':
      return 'Law Firm/Professional - Interpretations and analysis from legal professionals'
    default:
      return 'Unknown trust tier'
  }
}

// Helper function to get feed type color
function getFeedTypeColor(type: string): string {
  switch (type) {
    case 'FATF': return 'text-red-600 bg-red-50'
    case 'ESMA': return 'text-blue-600 bg-blue-50'
    case 'SEC': return 'text-green-600 bg-green-50'
    case 'CBUAE': return 'text-purple-600 bg-purple-50'
    case 'MAS': return 'text-orange-600 bg-orange-50'
    case 'FCA': return 'text-indigo-600 bg-indigo-50'
    default: return 'text-gray-600 bg-gray-50'
  }
}