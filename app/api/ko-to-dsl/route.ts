import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

interface KnowledgeObject {
  ko_id: string
  title: string
  jurisdiction: string[]
  domain: string
  category: string
  confidence: string
  publisher: string
  effective_date: string
  status: string
  tags: string[]
  country_code?: string
  region?: string
  source_uri?: string
}

interface DSLRule {
  id: string
  name: string
  content: string
  jurisdiction: string
  domain: string
  status: "draft" | "validated" | "compiled" | "error"
  lastModified: string
  tests: any[]
}

export async function GET() {
  try {
    // Fetch DSL rules from database
    const dslRules = await db.dSLRule.findMany({
      include: {
        knowledgeObject: true
      }
    })

    return NextResponse.json({
      success: true,
      data: dslRules
    })
  } catch (error) {
    console.error('Error fetching DSL rules:', error)
    return NextResponse.json({ 
      success: false, 
      error: 'Failed to fetch DSL rules' 
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { ko }: { ko: KnowledgeObject } = await request.json()

    if (!ko) {
      return NextResponse.json({ success: false, error: 'Knowledge Object is required' }, { status: 400 })
    }

    // Generate DSL rule from Knowledge Object
    const dslRule: DSLRule = {
      id: `DSL-${ko.ko_id}`,
      name: `${ko.title.replace(/\s+/g, '_')}_v1`,
      content: generateDSLContent(ko),
      jurisdiction: ko.jurisdiction[0] || 'GLOBAL',
      domain: ko.domain,
      status: 'draft',
      lastModified: new Date().toISOString(),
      tests: []
    }

    return NextResponse.json({
      success: true,
      dslRule,
      message: `Successfully generated DSL rule from ${ko.title}`
    })

  } catch (error) {
    console.error('Error in KO to DSL compilation:', error)
    return NextResponse.json({ 
      success: false, 
      error: 'Internal server error during compilation' 
    }, { status: 500 })
  }
}

function generateDSLContent(ko: KnowledgeObject): string {
  // Generate DSL content based on KO metadata
  const jurisdiction = ko.jurisdiction[0] || 'GLOBAL'
  const domain = ko.domain.toUpperCase()
  
  return `# Auto-generated DSL Rule from Knowledge Object
rule: ${ko.title.replace(/\s+/g, '_')}_v1
jurisdiction: ${jurisdiction}
domain: ${domain}
metadata:
  ko_ref: ${ko.ko_id}
  source: ${ko.publisher}
  effective_date: ${ko.effective_date}
  confidence: ${ko.confidence}
  tags: [${ko.tags.join(', ')}]
when:
  # TODO: Add specific conditions based on ${ko.category} category
  - input.domain == "${domain.toLowerCase()}"
  - input.jurisdiction == "${jurisdiction.toLowerCase()}"
then:
  # TODO: Add specific actions based on ${ko.category} category
  - flag: "COMPLIANCE_CHECK_REQUIRED"
  - require: "apply_${domain.toLowerCase()}_rules"
explain:
  reason_codes: ["KO_BASED_RULE", "${jurisdiction}_REGULATION"]
  description: "Rule derived from ${ko.title} (${ko.ko_id})"
tests:
  - name: basic_compliance_check
    input: { domain: "${domain.toLowerCase()}", jurisdiction: "${jurisdiction.toLowerCase()}" }
    expect: { flagged: true, action_required: true }`
}