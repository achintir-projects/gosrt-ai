import { NextRequest, NextResponse } from 'next/server'

interface MarketplaceAsset {
  id: string
  name: string
  type: 'DSL_RULE' | 'AGENT_PACK' | 'COMPLIANCE_ASSET'
  description?: string
  assetData: string
  price?: number
  creatorId: string
  rating: number
  downloadCount: number
  status: 'ACTIVE' | 'REVIEW' | 'SUSPENDED'
  createdAt: string
  updatedAt: string
}

interface MarketplaceResponse {
  success: boolean
  assets?: MarketplaceAsset[]
  asset?: MarketplaceAsset
  error?: string
  message?: string
}

// Mock marketplace assets
const mockAssets: MarketplaceAsset[] = [
  {
    id: 'aml-travel-rule-dsl-v1',
    name: 'AML Travel Rule DSL',
    type: 'DSL_RULE',
    description: 'Complete DSL implementation for FATF Travel Rule compliance',
    assetData: 'rule: aml_travel_rule_v1\\njurisdiction: GLOBAL\\ndomain: PAYMENTS\\nwhen:\\n  - input.transaction_type == "cross_border_remittance"\\n  - input.amount > 1000\\nthen:\\n  - flag: "TRAVEL_RULE_REQUIRED"\\n  - require: "collect_beneficiary_info"',
    price: 50,
    creatorId: 'compliance-labs-inc',
    rating: 4.8,
    downloadCount: 234,
    status: 'ACTIVE',
    createdAt: '2025-06-23T08:00:00Z',
    updatedAt: '2025-06-23T08:00:00Z'
  },
  {
    id: 'kyc-verification-agent-v2',
    name: 'KYC Verification Agent Pack',
    type: 'AGENT_PACK',
    description: 'Advanced KYC verification with document analysis and biometric checks',
    assetData: '{\n  "name": "KYC_Verification_Agent",\n  "capabilities": ["document_verification", "biometric_check", "risk_assessment"],\n  "config": {\n    "confidence_threshold": 0.95,\n    "max_processing_time": 30000\n  }\n}',
    price: 120,
    creatorId: 'fintech-solutions-ltd',
    rating: 4.6,
    downloadCount: 189,
    status: 'ACTIVE',
    createdAt: '2025-06-23T09:00:00Z',
    updatedAt: '2025-06-23T09:00:00Z'
  },
  {
    id: 'hipaa-compliance-api-v1',
    name: 'HIPAA Compliance API',
    type: 'COMPLIANCE_ASSET',
    description: 'Dockerized HIPAA compliance API with PHI handling and audit logging',
    assetData: '{\n  "service_type": "HIPAA_API",\n  "dockerfile": "FROM python:3.9-slim\\nCOPY requirements.txt .\\nRUN pip install -r requirements.txt\\nCOPY . .\\nEXPOSE 8080\\nCMD [\\"python\\", \\"app.py\\"]",\n  "endpoints": [\n    {\n      "path": "/verify-phi",\n      "method": "POST",\n      "description": "Verify PHI compliance"\n    },\n    {\n      "path": "/audit-log",\n      "method": "GET",\n      "description": "Retrieve audit logs"\n    }\n  ]\n}',
    price: 75,
    creatorId: 'healthtech-compliance',
    rating: 4.9,
    downloadCount: 156,
    status: 'ACTIVE',
    createdAt: '2025-06-23T10:00:00Z',
    updatedAt: '2025-06-23T10:00:00Z'
  },
  {
    id: 'esg-taxonomy-validator-v1',
    name: 'ESG Taxonomy Validator',
    type: 'DSL_RULE',
    description: 'EU Taxonomy compliance validation for green financial products',
    assetData: 'rule: esg_taxonomy_validator_v1\\njurisdiction: EU\\ndomain: ESG\\nwhen:\\n  - input.product_type == "green_financial"\\n  - input.sector in ["renewable_energy", "energy_efficiency"]\\nthen:\\n  - flag: "TAXONOMY_ELIGIBLE"\\n  - require: "disclosure_metrics"',
    price: 40,
    creatorId: 'esg-analytics',
    rating: 4.7,
    downloadCount: 98,
    status: 'REVIEW',
    createdAt: '2025-06-23T11:00:00Z',
    updatedAt: '2025-06-23T11:00:00Z'
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const creator = searchParams.get('creator')
    const minRating = searchParams.get('minRating')

    let assets = [...mockAssets]

    if (type) {
      assets = assets.filter(asset => asset.type === type.toUpperCase().replace(' ', '_'))
    }

    if (creator) {
      assets = assets.filter(asset => asset.creatorId === creator)
    }

    if (minRating) {
      const rating = parseFloat(minRating)
      assets = assets.filter(asset => asset.rating >= rating)
    }

    return NextResponse.json<MarketplaceResponse>({
      success: true,
      assets,
      message: `Retrieved ${assets.length} marketplace assets`
    })

  } catch (error) {
    console.error('Error fetching marketplace assets:', error)
    return NextResponse.json<MarketplaceResponse>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, assetId, review } = body

    if (action === 'download') {
      const asset = mockAssets.find(a => a.id === assetId)
      
      if (!asset) {
        return NextResponse.json<MarketplaceResponse>({
          success: false,
          error: 'Asset not found'
        }, { status: 404 })
      }

      // Increment download count
      asset.downloadCount += 1

      return NextResponse.json<MarketplaceResponse>({
        success: true,
        asset,
        message: `Asset ${asset.name} downloaded successfully`
      })
    }

    if (action === 'review') {
      const asset = mockAssets.find(a => a.id === assetId)
      
      if (!asset) {
        return NextResponse.json<MarketplaceResponse>({
          success: false,
          error: 'Asset not found'
        }, { status: 404 })
      }

      // Update rating (simplified - in reality would be more complex)
      if (review && review.rating >= 1 && review.rating <= 5) {
        asset.rating = ((asset.rating * (asset.downloadCount - 1)) + review.rating) / asset.downloadCount
      }

      return NextResponse.json<MarketplaceResponse>({
        success: true,
        asset,
        message: `Review submitted for ${asset.name}`
      })
    }

    return NextResponse.json<MarketplaceResponse>({
      success: false,
      error: 'Invalid action'
    }, { status: 400 })

  } catch (error) {
    console.error('Error in marketplace operation:', error)
    return NextResponse.json<MarketplaceResponse>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 })
  }
}