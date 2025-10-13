import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const version = searchParams.get('version') || '2.0'

    const glassboxSpec = await db.glassboxSpec.findFirst({
      where: { version }
    })

    if (!glassboxSpec) {
      // Create default spec if not found
      const defaultSpec = await createDefaultGlassboxSpec()
      return NextResponse.json({
        success: true,
        data: defaultSpec
      })
    }

    return NextResponse.json({
      success: true,
      data: glassboxSpec
    })
  } catch (error) {
    console.error('Error fetching Glassbox spec:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch Glassbox spec' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { version, schema, description, examples } = body

    if (!version || !schema) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: version, schema' },
        { status: 400 }
      )
    }

    const glassboxSpec = await db.glassboxSpec.create({
      data: {
        version,
        schema: JSON.stringify(schema),
        description: description || null,
        examples: JSON.stringify(examples || {}),
        status: 'ACTIVE'
      }
    })

    return NextResponse.json({
      success: true,
      data: glassboxSpec
    })
  } catch (error) {
    console.error('Error creating Glassbox spec:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create Glassbox spec' },
      { status: 500 }
    )
  }
}

async function createDefaultGlassboxSpec() {
  const defaultSchema = {
    $schema: "http://json-schema.org/draft-07/schema#",
    $id: "https://gosrt.org/glassbox-standard-v2.json",
    title: "GOSRT Glassbox Standard v2.0",
    description: "Open specification for Compliance DSL and DecisionBundle formats",
    type: "object",
    properties: {
      dslRule: {
        type: "object",
        properties: {
          id: { type: "string", description: "Unique identifier for the DSL rule" },
          name: { type: "string", description: "Human-readable name of the rule" },
          description: { type: "string", description: "Detailed description of the rule" },
          code: { type: "string", description: "DSL code implementation" },
          language: { type: "string", enum: ["GOSRT_DSL"], description: "Programming language" },
          version: { type: "string", description: "Version of the rule" },
          status: { type: "string", enum: ["DRAFT", "ACTIVE", "DEPRECATED"], description: "Current status" },
          knowledgeObjectId: { type: "string", description: "Reference to source knowledge object" },
          compiledAt: { type: "string", format: "date-time", description: "When the rule was compiled" },
          createdAt: { type: "string", format: "date-time", description: "When the rule was created" },
          updatedAt: { type: "string", format: "date-time", description: "When the rule was last updated" }
        },
        required: ["id", "name", "code", "language", "version", "status"]
      },
      decisionBundle: {
        type: "object",
        properties: {
          id: { type: "string", description: "Unique identifier for the decision bundle" },
          name: { type: "string", description: "Human-readable name" },
          description: { type: "string", description: "Detailed description" },
          decisionData: { type: "object", description: "The actual decision data" },
          explanation: { type: "string", description: "AI-generated explanation of the decision" },
          confidence: { type: "number", minimum: 0, maximum: 1, description: "Confidence score (0-1)" },
          status: { type: "string", enum: ["PENDING", "COMPLETED", "FAILED"], description: "Current status" },
          hash: { type: "string", description: "SHA-256 hash of decision data" },
          signature: { type: "string", description: "Digital signature" },
          zkProof: { type: "string", description: "Zero-knowledge proof" },
          proofVerified: { type: "boolean", description: "Whether ZK proof is verified" },
          knowledgeObjectId: { type: "string", description: "Reference to source knowledge object" },
          dslRuleId: { type: "string", description: "Reference to DSL rule used" },
          createdAt: { type: "string", format: "date-time", description: "When the bundle was created" },
          updatedAt: { type: "string", format: "date-time", description: "When the bundle was last updated" }
        },
        required: ["id", "name", "decisionData", "explanation", "confidence", "status"]
      }
    },
    required: ["dslRule", "decisionBundle"]
  }

  const defaultExamples = {
    dslRule: {
      id: "aml_travel_rule_eu_v3",
      name: "AML Travel Rule - EU",
      description: "Anti-Money Laundering Travel Rule compliance for EU jurisdictions",
      code: "RULE aml_travel_rule_eu_v3:\n  IF transaction.amount > 1000 EUR\n  AND transaction.is_cross_border\n  THEN REQUIRE sender.originator_info\n  AND REQUIRE beneficiary_info\n  AND CHECK sanctions_list",
      language: "GOSRT_DSL",
      version: "3.0",
      status: "ACTIVE",
      knowledgeObjectId: "ko_aml_eu_001"
    },
    decisionBundle: {
      id: "db-aml-12345",
      name: "AML Travel Rule Decision",
      decisionData: {
        transaction: {
          amount: 1500,
          currency: "EUR",
          is_cross_border: true,
          sender: { name: "John Doe", country: "DE" },
          beneficiary: { name: "Jane Smith", country: "FR" }
        },
        compliance_result: {
          requires_originator: true,
          requires_beneficiary: true,
          sanctions_check: "CLEAR"
        }
      },
      explanation: "Transaction exceeds 1000 EUR threshold and is cross-border, requiring full originator and beneficiary information. Sanctions check returned clear.",
      confidence: 0.98,
      status: "COMPLETED",
      hash: "sha256:a1b2c3d4e5f6...",
      proofVerified: true
    }
  }

  return await db.glassboxSpec.create({
    data: {
      version: "2.0",
      schema: JSON.stringify(defaultSchema),
      description: "GOSRT Glassbox Standard v2.0 - Open specification for Compliance DSL and DecisionBundle formats",
      examples: JSON.stringify(defaultExamples),
      status: "ACTIVE"
    }
  })
}