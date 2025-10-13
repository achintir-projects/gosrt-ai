import { db } from './src/lib/db'

async function main() {
  console.log('🌱 Seeding database...')

  try {
    // Create sample Knowledge Objects first
    const knowledgeObjects = await Promise.all([
      db.knowledgeObject.create({
        data: {
          name: 'AML Transaction Monitoring Regulation',
          description: 'Regulatory requirements for AML transaction monitoring',
          type: 'REGULATION',
          source: 'FATF',
          content: 'Financial institutions must implement transaction monitoring systems to detect and report suspicious activities.',
          version: '1.0',
          jurisdiction: 'Global',
          category: 'AML',
          trustTier: 'T1',
          status: 'ACTIVE'
        }
      }),
      db.knowledgeObject.create({
        data: {
          name: 'KYC Customer Verification Standard',
          description: 'Standard for customer identity verification',
          type: 'STANDARD',
          source: 'FCA',
          content: 'Financial institutions must verify customer identity using reliable and independent documents.',
          version: '1.0',
          jurisdiction: 'UK',
          category: 'KYC',
          trustTier: 'T1',
          status: 'ACTIVE'
        }
      })
    ])

    // Create sample DSL Rules
    const dslRules = await Promise.all([
      db.dSLRule.create({
        data: {
          name: 'AML Transaction Monitoring',
          description: 'Rule for monitoring suspicious transactions',
          code: 'WHEN transaction.amount > 10000 THEN flag_as_suspicious()',
          language: 'GOSRT_DSL',
          version: '1.0',
          status: 'ACTIVE',
          compiledAt: new Date(),
          knowledgeObjectId: knowledgeObjects[0].id
        }
      }),
      db.dSLRule.create({
        data: {
          name: 'KYC Customer Verification',
          description: 'Rule for verifying customer identity',
          code: 'WHEN customer.risk_score > 0.7 THEN require_additional_verification()',
          language: 'GOSRT_DSL',
          version: '1.0',
          status: 'ACTIVE',
          compiledAt: new Date(),
          knowledgeObjectId: knowledgeObjects[1].id
        }
      })
    ])

    // Create sample Governance Workflows
    const workflows = await Promise.all([
      db.governanceWorkflow.create({
        data: {
          name: 'CAB Approval - New AML Rules',
          type: 'CAB_APPROVAL',
          status: 'IN_REVIEW',
          priority: 'HIGH',
          requestor: 'compliance@tenant.com',
          description: 'Approval for new AML monitoring rules implementation',
          payload: JSON.stringify({
            ruleIds: [dslRules[0].id],
            implementationDate: '2025-06-30',
            riskAssessment: 'HIGH'
          })
        }
      }),
      db.governanceWorkflow.create({
        data: {
          name: 'Change Request - KYC Process Update',
          type: 'CHANGE_REQUEST',
          status: 'PENDING',
          priority: 'MEDIUM',
          requestor: 'ops@tenant.com',
          description: 'Update KYC verification process to include new document types',
          payload: JSON.stringify({
            currentProcess: 'document_verification',
            newProcess: 'enhanced_document_verification',
            estimatedImpact: 'MEDIUM'
          })
        }
      })
    ])

    // Create sample RACI Roles
    await Promise.all([
      db.rACIRole.create({
        data: {
          entityId: workflows[0].id,
          entityType: 'GOVERNANCE_WORKFLOW',
          responsible: 'compliance@tenant.com',
          accountable: 'cco@tenant.com',
          consulted: '["legal@tenant.com", "tech@tenant.com"]',
          informed: '["audit@tenant.com"]',
          effectiveFrom: new Date()
        }
      }),
      db.rACIRole.create({
        data: {
          entityId: dslRules[0].id,
          entityType: 'DSL_RULE',
          responsible: 'compliance@tenant.com',
          accountable: 'cco@tenant.com',
          effectiveFrom: new Date()
        }
      })
    ])

    // Create sample Compliance Assets
    const assets = await Promise.all([
      db.complianceAsset.create({
        data: {
          name: 'AML Monitoring Service',
          type: 'DOCKER_SERVICE',
          sourceDSL: dslRules[0].id,
          generatedConfig: JSON.stringify({
            version: '1.0.0',
            docker: {
              image: 'gosrt/aml-service:latest',
              ports: [8080]
            }
          }),
          template: '# Dockerfile for AML Service\nFROM node:18-alpine\nWORKDIR /app\nCOPY . .\nEXPOSE 8080\nCMD ["node", "index.js"]',
          status: 'DEPLOYED'
        }
      }),
      db.complianceAsset.create({
        data: {
          name: 'KYC Verification SDK',
          type: 'SDK_CONNECTOR',
          sourceDSL: dslRules[1].id,
          generatedConfig: JSON.stringify({
            version: '1.0.0',
            sdk: {
              language: 'javascript',
              endpoints: {
                baseUrl: 'https://api.gosrt.com'
              }
            }
          }),
          template: '// KYC Verification SDK\nclass KYCSDK {\n  constructor(config) {\n    this.config = config;\n  }\n  \n  async verify(customer) {\n    // Implementation\n  }\n}',
          status: 'GENERATED'
        }
      })
    ])

    // Create sample Generated Services
    const services = await Promise.all([
      db.generatedService.create({
        data: {
          assetId: assets[0].id,
          name: 'AML Transaction Monitor',
          serviceType: 'COMPLIANCE_API',
          dockerfile: '# Generated Dockerfile for AML Service\nFROM node:18-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nEXPOSE 8080\nCMD ["node", "index.js"]',
          endpoints: JSON.stringify([
            {
              method: 'POST',
              path: '/validate',
              description: 'Validate transaction against AML rules'
            }
          ]),
          sdkStubs: '// AML Service SDK Stubs\nclass AMLService {\n  async validate(transaction) {\n    // Implementation\n  }\n}',
          status: 'DEPLOYED'
        }
      }),
      db.generatedService.create({
        data: {
          assetId: assets[1].id,
          name: 'KYC Verification Connector',
          serviceType: 'CONNECTOR_SDK',
          dockerfile: '# Generated Dockerfile for KYC SDK\nFROM node:18-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nEXPOSE 8080\nCMD ["node", "index.js"]',
          endpoints: JSON.stringify([
            {
              method: 'POST',
              path: '/verify',
              description: 'Verify customer identity'
            }
          ]),
          sdkStubs: '// KYC SDK Stubs\nclass KYCConnector {\n  async verify(customer) {\n    // Implementation\n  }\n}',
          status: 'READY'
        }
      })
    ])

    // Create sample Deployment Records
    await Promise.all([
      db.deploymentRecord.create({
        data: {
          serviceId: services[0].id,
          environment: 'PRODUCTION',
          status: 'DEPLOYED',
          deploymentUrl: 'https://aml-service.gosrt.com',
          logs: 'Deployment successful',
          metrics: JSON.stringify({
            uptime: '99.9%',
            responseTime: '150ms',
            errorRate: '0.1%'
          })
        }
      }),
      db.deploymentRecord.create({
        data: {
          serviceId: services[1].id,
          environment: 'DEVELOPMENT',
          status: 'PENDING',
          logs: 'Pending deployment'
        }
      })
    ])

    console.log('✅ Database seeded successfully!')
    console.log(`📊 Created ${dslRules.length} DSL rules`)
    console.log(`📋 Created ${workflows.length} governance workflows`)
    console.log(`🏗️ Created ${assets.length} compliance assets`)
    console.log(`⚙️ Created ${services.length} generated services`)

  } catch (error) {
    console.error('❌ Error seeding database:', error)
    throw error
  }
}

main()
  .catch((e) => {
    console.error('❌ Failed to seed database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })