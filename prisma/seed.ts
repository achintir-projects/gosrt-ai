import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create sample Knowledge Objects
  const knowledgeObjects = await Promise.all([
    prisma.knowledgeObject.create({
      data: {
        name: 'AML Travel Rule EU',
        description: 'European Union Anti-Money Laundering Travel Rule Regulation',
        type: 'REGULATION',
        source: 'EU',
        content: 'The Travel Rule requires financial institutions to share certain information about the originators and beneficiaries of virtual asset transfers.',
        version: 'v3.0',
        jurisdiction: 'EU',
        category: 'AML',
        trustTier: 'T1',
        status: 'ACTIVE'
      }
    }),
    prisma.knowledgeObject.create({
      data: {
        name: 'Basel III Liquidity Coverage Ratio',
        description: 'Basel III framework for liquidity risk management',
        type: 'STANDARD',
        source: 'BIS',
        content: 'The Liquidity Coverage Ratio (LCR) promotes resilience in the short-term by ensuring banks have sufficient liquid assets.',
        version: 'v2.0',
        jurisdiction: 'GLOBAL',
        category: 'CAPITAL_ADEQUACY',
        trustTier: 'T0',
        status: 'ACTIVE'
      }
    })
  ])

  // Create sample DSL Rules
  const dslRules = await Promise.all([
    prisma.dSLRule.create({
      data: {
        name: 'AML Travel Rule Validation',
        description: 'Validates transfers against AML Travel Rule requirements',
        code: `WHEN transfer.amount > 10000
THEN REQUIRE originator.identification
AND REQUIRE beneficiary.identification
AND CHECK sanctions_screening(originator, beneficiary)`,
        language: 'GOSRT_DSL',
        version: '1.0',
        status: 'ACTIVE',
        knowledgeObjectId: knowledgeObjects[0].id
      }
    }),
    prisma.dSLRule.create({
      data: {
        name: 'Basel LCR Compliance',
        description: 'Calculates and validates Liquidity Coverage Ratio',
        code: `WHEN bank.liquidity_assets / bank.net_cash_outflows < 1.0
THEN FLAG "LCR below minimum"
AND REQUIRE increase_liquidity_assets()`,
        language: 'GOSRT_DSL',
        version: '1.0',
        status: 'ACTIVE',
        knowledgeObjectId: knowledgeObjects[1].id
      }
    })
  ])

  // Create sample Decision Bundles
  const decisionBundles = await Promise.all([
    prisma.decisionBundle.create({
      data: {
        name: 'AML Travel Rule Decision - DB-uuid-12345',
        description: 'Compliance decision for international transfer',
        decisionData: JSON.stringify({
          transferId: 'tx-12345',
          amount: 15000,
          currency: 'EUR',
          originator: 'Customer A',
          beneficiary: 'Customer B'
        }),
        explanation: 'Transfer complies with AML Travel Rule requirements. Both parties identified and screened.',
        confidence: 0.95,
        status: 'COMPLETED',
        hash: 'sha256:abc123...',
        signature: 'dilithium:sig456...',
        zkProof: 'zkproof:proof789...',
        proofVerified: true,
        knowledgeObjectId: knowledgeObjects[0].id,
        dslRuleId: dslRules[0].id
      }
    }),
    prisma.decisionBundle.create({
      data: {
        name: 'Basel LCR Decision - DB-uuid-67890',
        description: 'Liquidity Coverage Ratio compliance decision',
        decisionData: JSON.stringify({
          bankId: 'bank-xyz',
          liquidityAssets: 120000000,
          netCashOutflows: 100000000,
          lcr: 1.2
        }),
        explanation: 'Bank meets Basel III LCR requirements with 120% coverage ratio.',
        confidence: 0.98,
        status: 'COMPLETED',
        hash: 'sha256:def456...',
        signature: 'dilithium:sig789...',
        zkProof: 'zkproof:proof012...',
        proofVerified: true,
        knowledgeObjectId: knowledgeObjects[1].id,
        dslRuleId: dslRules[1].id
      }
    })
  ])

  // Create sample Governance Workflows
  const governanceWorkflows = await Promise.all([
    prisma.governanceWorkflow.create({
      data: {
        name: 'CAB Approval - AML System Update',
        type: 'CAB_APPROVAL',
        status: 'APPROVED',
        priority: 'HIGH',
        requestor: 'John Smith',
        description: 'Update AML system with new Travel Rule requirements',
        payload: JSON.stringify({
          system: 'AML_PLATFORM',
          version: '2.1.0',
          changes: ['Travel Rule v3.0 integration', 'Enhanced screening']
        }),
        approvals: JSON.stringify([
          {
            approver: 'Jane Doe',
            role: 'CAB_CHAIR',
            status: 'APPROVED',
            timestamp: new Date().toISOString()
          }
        ]),
        completedAt: new Date()
      }
    }),
    prisma.governanceWorkflow.create({
      data: {
        name: 'Change Request - Basel III Implementation',
        type: 'CHANGE_REQUEST',
        status: 'IN_REVIEW',
        priority: 'MEDIUM',
        requestor: 'Alice Johnson',
        description: 'Implement Basel III LCR calculation module',
        payload: JSON.stringify({
          module: 'LCR_CALCULATOR',
          priority: 'MEDIUM',
          estimatedEffort: '40 hours'
        })
      }
    })
  ])

  // Create sample RACI Roles
  const raciRoles = await Promise.all([
    prisma.rACIRole.create({
      data: {
        entityId: governanceWorkflows[0].id,
        entityType: 'GOVERNANCE_WORKFLOW',
        responsible: 'John Smith',
        accountable: 'Jane Doe',
        consulted: '["Bob Wilson", "Carol White"]',
        informed: '["David Brown"]',
        effectiveFrom: new Date()
      }
    }),
    prisma.rACIRole.create({
      data: {
        entityId: dslRules[0].id,
        entityType: 'DSL_RULE',
        responsible: 'AML Team',
        accountable: 'Compliance Officer',
        effectiveFrom: new Date()
      }
    })
  ])

  // Create sample Regulatory Signatures
  const regulatorySignatures = await Promise.all([
    prisma.regulatorySignature.create({
      data: {
        decisionBundleId: decisionBundles[0].id,
        regulatorId: 'EU_REGULATOR',
        signature: 'eu_signature_123',
        timestamp: new Date(),
        status: 'VERIFIED',
        comments: 'Complies with EU AML regulations'
      }
    }),
    prisma.regulatorySignature.create({
      data: {
        decisionBundleId: decisionBundles[1].id,
        regulatorId: 'BIS_REGULATOR',
        signature: 'bis_signature_456',
        timestamp: new Date(),
        status: 'VERIFIED',
        comments: 'Meets Basel III requirements'
      }
    })
  ])

  // Create sample Compliance Assets
  const complianceAssets = await Promise.all([
    prisma.complianceAsset.create({
      data: {
        name: 'AML Travel Rule Service',
        type: 'DOCKER_SERVICE',
        sourceDSL: dslRules[0].id,
        generatedConfig: JSON.stringify({
          version: '1.0.0',
          docker: {
            image: 'gosrt/aml-service:latest',
            ports: [8080]
          }
        }),
        template: 'FROM node:18-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nEXPOSE 8080\nCMD ["node", "index.js"]',
        status: 'DEPLOYED'
      }
    }),
    prisma.complianceAsset.create({
      data: {
        name: 'Basel LCR Calculator',
        type: 'SDK_CONNECTOR',
        sourceDSL: dslRules[1].id,
        generatedConfig: JSON.stringify({
          version: '1.0.0',
          sdk: {
            language: 'javascript',
            endpoints: ['/calculate', '/validate']
          }
        }),
        template: 'class BaselLCR {\n  constructor(config) {\n    this.config = config;\n  }\n  calculate(assets, outflows) {\n    return assets / outflows;\n  }\n}',
        status: 'DEPLOYED'
      }
    })
  ])

  // Create sample Generated Services
  const generatedServices = await Promise.all([
    prisma.generatedService.create({
      data: {
        assetId: complianceAssets[0].id,
        name: 'AML Validation Service',
        serviceType: 'AML_API',
        dockerfile: 'FROM node:18-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nEXPOSE 8080\nCMD ["node", "index.js"]',
        endpoints: JSON.stringify([
          {
            method: 'POST',
            path: '/validate',
            description: 'Validate AML compliance'
          }
        ]),
        sdkStubs: 'class AMLService {\n  async validate(data) {\n    // Implementation\n  }\n}',
        status: 'DEPLOYED'
      }
    }),
    prisma.generatedService.create({
      data: {
        assetId: complianceAssets[1].id,
        name: 'LCR Calculator Service',
        serviceType: 'BASEL_API',
        dockerfile: 'FROM python:3.9\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\nCOPY . .\nEXPOSE 8080\nCMD ["python", "app.py"]',
        endpoints: JSON.stringify([
          {
            method: 'POST',
            path: '/calculate',
            description: 'Calculate LCR ratio'
          }
        ]),
        sdkStubs: 'class LCRService {\n  calculate(assets, outflows) {\n    return assets / outflows;\n  }\n}',
        status: 'DEPLOYED'
      }
    })
  ])

  // Create sample Deployment Records
  const deploymentRecords = await Promise.all([
    prisma.deploymentRecord.create({
      data: {
        serviceId: generatedServices[0].id,
        environment: 'PRODUCTION',
        status: 'DEPLOYED',
        deploymentUrl: 'https://aml-service.gosrt.com',
        logs: 'Deployment successful',
        metrics: '{"uptime": "99.9%", "response_time": "120ms"}',
        decisionBundleId: decisionBundles[0].id
      }
    }),
    prisma.deploymentRecord.create({
      data: {
        serviceId: generatedServices[1].id,
        environment: 'PRODUCTION',
        status: 'DEPLOYED',
        deploymentUrl: 'https://lcr-calculator.gosrt.com',
        logs: 'Deployment completed successfully',
        metrics: '{"uptime": "99.8%", "response_time": "95ms"}',
        decisionBundleId: decisionBundles[1].id
      }
    })
  ])

  console.log('✅ Database seeded successfully!')
  console.log(`📊 Created ${knowledgeObjects.length} knowledge objects`)
  console.log(`📝 Created ${dslRules.length} DSL rules`)
  console.log(`📦 Created ${decisionBundles.length} decision bundles`)
  console.log(`🏛️ Created ${governanceWorkflows.length} governance workflows`)
  console.log(`👥 Created ${raciRoles.length} RACI roles`)
  console.log(`✍️ Created ${regulatorySignatures.length} regulatory signatures`)
  console.log(`🔧 Created ${complianceAssets.length} compliance assets`)
  console.log(`⚙️ Created ${generatedServices.length} generated services`)
  console.log(`🚀 Created ${deploymentRecords.length} deployment records`)
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })