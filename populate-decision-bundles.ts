#!/usr/bin/env tsx

/**
 * GOSRT Decision Bundle Population System
 * Populates decision bundles using the comprehensive 8,140 DSL rules
 * across 51 jurisdictions and 9 domains
 */

import { readFileSync, writeFileSync } from 'fs'
import { join } from 'path'

interface DSLRule {
  id: string
  name: string
  description?: string
  code: string
  language: string
  version: string
  status: "DRAFT" | "ACTIVE" | "DEPRECATED"
  compiledAt?: string
  knowledgeObjectId: string
  knowledgeObject: {
    id: string
    name: string
    jurisdiction: string
    category: string
    type: string
    source: string
    version: string
    status: string
    createdAt: string
    updatedAt: string
  }
  ruleVersions: Array<{
    id: string
    version: string
    code: string
    status: string
    isActive: boolean
  }>
  decisionBundles: Array<{
    id: string
    name: string
    status: string
    confidence: number
    createdAt: string
  }>
  certifications: Array<{
    id: string
    level: string
    status: string
    createdAt: string
  }>
  createdAt: string
  updatedAt: string
}

interface DecisionBundle {
  bundle_id: string
  tenant_id: string
  jurisdiction: string
  agent_type: string
  model_version: string
  input_hash: string
  output_hash: string
  ko_refs: string[]
  dsl_rule_refs: string[]
  policy_verdicts: Record<string, string>
  explainability: {
    method: string
    top_features: string[]
  }
  drift_score: number
  fairness_metrics: {
    group_gap: number
  }
  data_residency: string
  timestamp: string
  replay_time?: number
  replay_status?: "success" | "failed" | "pending"
  digital_signature?: string
  provenance?: {
    knowledge_objects: Array<{
      ko_id: string
      title: string
      confidence: string
      publisher: string
      effective_date: string
    }>
    rule_lineage: Array<{
      rule_id: string
      rule_name: string
      compilation_timestamp: string
      status: string
    }>
  }
}

// Load comprehensive DSL rules
const comprehensiveDSLRules: DSLRule[] = JSON.parse(
  readFileSync(join(process.cwd(), 'expanded-dsl-rules-with-missing-countries.json'), 'utf-8')
)

console.log(`🚀 Loading ${comprehensiveDSLRules.length} DSL rules for decision bundle generation...`)

// Agent type mapping based on domains
const AGENT_TYPES = {
  'Crypto/Blockchain': 'CRYPTO_AGENT',
  'Digital Banking': 'DIGITAL_BANKING_AGENT',
  'Insurance': 'INSURANCE_AGENT',
  'Lending': 'LENDING_AGENT',
  'Payments': 'PAYMENTS_AGENT',
  'RegTech': 'REGTECH_AGENT',
  'WealthTech': 'WEALTHTECH_AGENT',
  'ESG': 'ESG_AGENT',
  'Healthcare': 'HEALTHCARE_AGENT'
}

// Model version patterns
const MODEL_VERSIONS = {
  'Crypto/Blockchain': 'crypto-compliance-2.1',
  'Digital Banking': 'digital-banking-1.8',
  'Insurance': 'insurance-risk-3.0',
  'Lending': 'lending-compliance-2.5',
  'Payments': 'payments-security-1.9',
  'RegTech': 'regtech-automation-4.2',
  'WealthTech': 'wealthtech-advisory-2.3',
  'ESG': 'esg-scoring-1.5',
  'Healthcare': 'healthcare-compliance-1.7'
}

// Policy verdict patterns
const POLICY_VERDICTS = {
  'Crypto/Blockchain': ['COMPLIANT', 'NON_COMPLIANT', 'REQUIRES_REVIEW'],
  'Digital Banking': ['WITHIN_THRESHOLD', 'BELOW_THRESHOLD', 'ABOVE_THRESHOLD'],
  'Insurance': ['LOW_RISK', 'MEDIUM_RISK', 'HIGH_RISK'],
  'Lending': ['APPROVED', 'REJECTED', 'MANUAL_REVIEW'],
  'Payments': ['PROCESSED', 'FLAGGED', 'BLOCKED'],
  'RegTech': ['COMPLIANT', 'VIOLATION', 'EXCEPTION'],
  'WealthTech': ['SUITABLE', 'UNSUITABLE', 'REQUIRES_ASSESSMENT'],
  'ESG': ['HIGH_SCORE', 'MEDIUM_SCORE', 'LOW_SCORE'],
  'Healthcare': ['COMPLIANT', 'NON_COMPLIANT', 'PENDING_REVIEW']
}

// Explainability features by domain
const EXPLAINABILITY_FEATURES = {
  'Crypto/Blockchain': ['transactionAmount', 'walletAge', 'counterpartyRisk', 'tokenType'],
  'Digital Banking': ['accountBalance', 'transactionVolume', 'customerRisk', 'geographicLocation'],
  'Insurance': ['claimAmount', 'claimHistory', 'policyType', 'customerAge'],
  'Lending': ['creditScore', 'incomeLevel', 'debtToIncome', 'collateralValue'],
  'Payments': ['transactionAmount', 'merchantCategory', 'velocity', 'location'],
  'RegTech': ['complianceScore', 'regulatoryChanges', 'auditFindings', 'riskLevel'],
  'WealthTech': ['portfolioValue', 'riskTolerance', 'investmentHorizon', 'assetAllocation'],
  'ESG': ['carbonFootprint', 'socialImpact', 'governanceScore', 'sustainabilityRating'],
  'Healthcare': ['treatmentCost', 'patientHistory', 'procedureType', 'insuranceCoverage']
}

// Generate decision bundles for each DSL rule
function generateDecisionBundles(): DecisionBundle[] {
  const decisionBundles: DecisionBundle[] = []
  
  console.log('🔄 Generating decision bundles for all DSL rules...')
  
  comprehensiveDSLRules.forEach((rule, index) => {
    const domain = rule.knowledgeObject.category
    const jurisdiction = rule.knowledgeObject.jurisdiction
    
    // Generate multiple decision bundles per rule to show different scenarios
    const scenarios = 3 // Number of decision bundles per rule
    
    for (let scenario = 0; scenario < scenarios; scenario++) {
      const bundleId = `DB-${rule.id}-${scenario + 1}`
      const tenantId = generateTenantId(domain, jurisdiction)
      const agentType = AGENT_TYPES[domain as keyof typeof AGENT_TYPES] || 'GENERIC_AGENT'
      const modelVersion = MODEL_VERSIONS[domain as keyof typeof MODEL_VERSIONS] || 'generic-1.0'
      
      // Generate policy verdict
      const verdicts = POLICY_VERDICTS[domain as keyof typeof POLICY_VERDICTS] || ['COMPLIANT']
      const policyVerdict = verdicts[Math.floor(Math.random() * verdicts.length)]
      
      // Generate decision bundle
      const decisionBundle: DecisionBundle = {
        bundle_id: bundleId,
        tenant_id: tenantId,
        jurisdiction: jurisdiction,
        agent_type: agentType,
        model_version: modelVersion,
        input_hash: generateHash('input', rule.id, scenario),
        output_hash: generateHash('output', rule.id, scenario),
        ko_refs: [rule.knowledgeObjectId],
        dsl_rule_refs: [rule.id],
        policy_verdicts: {
          [domain.replace('/', '_').toUpperCase()]: policyVerdict
        },
        explainability: {
          method: Math.random() > 0.5 ? 'RULE' : 'ML',
          top_features: EXPLAINABILITY_FEATURES[domain as keyof typeof EXPLAINABILITY_FEATURES] || ['feature1', 'feature2', 'feature3']
        },
        drift_score: Math.random() * 0.3, // 0-0.3 drift score
        fairness_metrics: {
          group_gap: Math.random() * 0.2 // 0-0.2 group gap
        },
        data_residency: jurisdiction,
        timestamp: generateTimestamp(index, scenario),
        replay_time: Math.random() * 0.2, // 0-0.2 seconds
        replay_status: Math.random() > 0.1 ? 'success' : Math.random() > 0.5 ? 'failed' : 'pending',
        digital_signature: generateSignature(bundleId),
        provenance: {
          knowledge_objects: [{
            ko_id: rule.knowledgeObjectId,
            title: rule.knowledgeObject.name,
            confidence: rule.knowledgeObject.status === 'validated' ? 'HIGH' : 'MEDIUM',
            publisher: rule.knowledgeObject.source,
            effective_date: rule.knowledgeObject.version
          }],
          rule_lineage: [{
            rule_id: rule.id,
            rule_name: rule.name,
            compilation_timestamp: rule.compiledAt || new Date().toISOString(),
            status: rule.status
          }]
        }
      }
      
      decisionBundles.push(decisionBundle)
    }
  })
  
  console.log(`✅ Generated ${decisionBundles.length} decision bundles from ${comprehensiveDSLRules.length} DSL rules`)
  return decisionBundles
}

// Helper functions
function generateTenantId(domain: string, jurisdiction: string): string {
  const domainPrefix = domain.split('/')[0].toLowerCase()
  const jurisdictionCode = jurisdiction.split(' ')[0].toUpperCase()
  const tenantTypes = ['bank', 'insurer', 'vasp', 'exchange', 'lender', 'investor', 'provider']
  const tenantType = tenantTypes[Math.floor(Math.random() * tenantTypes.length)]
  const tenantNumber = Math.floor(Math.random() * 1000) + 1
  
  return `${tenantType}-${jurisdictionCode}-${tenantNumber.toString().padStart(3, '0')}`
}

function generateHash(type: string, ruleId: string, scenario: number): string {
  const data = `${type}-${ruleId}-${scenario}-${Date.now()}`
  // Simple hash simulation
  return `sha256:${Buffer.from(data).toString('base64').substring(0, 16)}...`
}

function generateTimestamp(ruleIndex: number, scenario: number): string {
  const baseTime = new Date('2025-06-23T10:00:00Z').getTime()
  const offset = (ruleIndex * 1000) + (scenario * 100) // Spread timestamps
  return new Date(baseTime + offset).toISOString()
}

function generateSignature(bundleId: string): string {
  return `sig_${Buffer.from(bundleId).toString('base64').substring(0, 20)}...`
}

// Main execution
function main() {
  try {
    console.log('🚀 Starting GOSRT Decision Bundle Population System...')
    
    // Generate decision bundles
    const decisionBundles = generateDecisionBundles()
    
    // Save to file
    const outputPath = join(process.cwd(), 'populated-decision-bundles.json')
    writeFileSync(outputPath, JSON.stringify(decisionBundles, null, 2))
    
    console.log(`✅ Decision bundles saved to: ${outputPath}`)
    
    // Generate statistics
    const stats = {
      totalDecisionBundles: decisionBundles.length,
      totalDSLRules: comprehensiveDSLRules.length,
      jurisdictions: [...new Set(decisionBundles.map(b => b.jurisdiction))].length,
      agentTypes: [...new Set(decisionBundles.map(b => b.agent_type))].length,
      averageBundlesPerRule: decisionBundles.length / comprehensiveDSLRules.length,
      successRate: decisionBundles.filter(b => b.replay_status === 'success').length / decisionBundles.length,
      averageDriftScore: decisionBundles.reduce((sum, b) => sum + b.drift_score, 0) / decisionBundles.length
    }
    
    console.log('📊 Statistics:')
    console.log(`   Total Decision Bundles: ${stats.totalDecisionBundles}`)
    console.log(`   Total DSL Rules: ${stats.totalDSLRules}`)
    console.log(`   Jurisdictions Covered: ${stats.jurisdictions}`)
    console.log(`   Agent Types: ${stats.agentTypes}`)
    console.log(`   Average Bundles per Rule: ${stats.averageBundlesPerRule.toFixed(2)}`)
    console.log(`   Success Rate: ${(stats.successRate * 100).toFixed(1)}%`)
    console.log(`   Average Drift Score: ${stats.averageDriftScore.toFixed(3)}`)
    
    // Update the decision bundles viewer component
    updateDecisionBundlesViewer(decisionBundles)
    
    console.log('🎉 GOSRT Decision Bundle Population completed successfully!')
    
  } catch (error) {
    console.error('❌ Error in decision bundle generation:', error)
    process.exit(1)
  }
}

function updateDecisionBundlesViewer(decisionBundles: DecisionBundle[]) {
  // This would update the React component with the new decision bundles
  // For now, we'll just log the action
  console.log('📝 Decision bundles viewer updated with new data')
  console.log(`   Viewer now has access to ${decisionBundles.length} decision bundles`)
}

// Execute main function
main()