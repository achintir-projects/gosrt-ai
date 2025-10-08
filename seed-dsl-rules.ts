import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// Comprehensive list of 51 countries with their regulatory focuses
const countries = [
  { code: 'US', name: 'United States', domains: ['AML', 'Banking', 'Securities', 'Privacy'] },
  { code: 'CA', name: 'Canada', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'GB', name: 'United Kingdom', domains: ['AML', 'Banking', 'Privacy', 'Crypto'] },
  { code: 'DE', name: 'Germany', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'FR', name: 'France', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'IT', name: 'Italy', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'ES', name: 'Spain', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'NL', name: 'Netherlands', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'CH', name: 'Switzerland', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'SE', name: 'Sweden', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'NO', name: 'Norway', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'DK', name: 'Denmark', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'FI', name: 'Finland', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'BE', name: 'Belgium', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'AT', name: 'Austria', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'IE', name: 'Ireland', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'PT', name: 'Portugal', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'GR', name: 'Greece', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'LU', name: 'Luxembourg', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'MT', name: 'Malta', domains: ['AML', 'Banking', 'Crypto', 'GDPR'] },
  { code: 'CY', name: 'Cyprus', domains: ['AML', 'Banking', 'Crypto', 'GDPR'] },
  { code: 'EE', name: 'Estonia', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'LV', name: 'Latvia', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'LT', name: 'Lithuania', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'PL', name: 'Poland', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'CZ', name: 'Czech Republic', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'SK', name: 'Slovakia', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'HU', name: 'Hungary', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'RO', name: 'Romania', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'BG', name: 'Bulgaria', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'HR', name: 'Croatia', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'SI', name: 'Slovenia', domains: ['AML', 'Banking', 'Privacy', 'GDPR'] },
  { code: 'AU', name: 'Australia', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'NZ', name: 'New Zealand', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'JP', name: 'Japan', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'CN', name: 'China', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'IN', name: 'India', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'SG', name: 'Singapore', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'HK', name: 'Hong Kong', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'KR', name: 'South Korea', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'MY', name: 'Malaysia', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'TH', name: 'Thailand', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'ID', name: 'Indonesia', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'PH', name: 'Philippines', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'VN', name: 'Vietnam', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'AE', name: 'United Arab Emirates', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'SA', name: 'Saudi Arabia', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'QA', name: 'Qatar', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'KW', name: 'Kuwait', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'BH', name: 'Bahrain', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'OM', name: 'Oman', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'IL', name: 'Israel', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'TR', name: 'Turkey', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'ZA', name: 'South Africa', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'NG', name: 'Nigeria', domains: ['AML', 'Banking', 'Privacy'] },
  { code: 'KE', name: 'Kenya', domains: ['AML', 'Banking', 'Privacy'] }
]

// DSL Rule templates for different domains
const ruleTemplates = {
  AML: {
    name: 'AML_CDD_REQUIREMENTS_{country}_v1',
    description: 'Customer Due Diligence requirements for {country} financial institutions',
    code: `# AML Customer Due Diligence Rule for {country}
rule: AML_CDD_REQUIREMENTS_{country}_v1
jurisdiction: {country}
domain: AML
metadata:
  ko_ref: KO-AML-CDD-{country}-v1
  source: {regulator}
  effective_date: 2025-01-01
  confidence: High
when:
  - customer.is_high_risk == true
  - transaction.amount > 10000
  - customer.due_diligence_level != "ENHANCED"
then:
  - flag: "ENHANCED_DUE_DILIGENCE_REQUIRED"
  - require: "PERFORM_ENHANCED_CDD"
explain:
  reason_codes: ["HIGH_RISK_CUSTOMER", "THRESHOLD_EXCEEDED", "CDD_LEVEL_INSUFFICIENT"]
  description: "Enhanced Customer Due Diligence required for high-risk customers above threshold"
  confidence: 0.9
  processing_method: "ENHANCED_NLP"`
  },
  Banking: {
    name: 'BANKING_LIQUIDITY_REQUIREMENT_{country}_v1',
    description: 'Liquidity coverage requirements for {country} banks',
    code: `# Banking Liquidity Coverage Rule for {country}
rule: BANKING_LIQUIDITY_REQUIREMENT_{country}_v1
jurisdiction: {country}
domain: Banking
metadata:
  ko_ref: KO-BANK-LIQ-{country}-v1
  source: {regulator}
  effective_date: 2025-01-01
  confidence: High
when:
  - bank.liquid_assets < bank.total_liabilities * 0.1
  - bank.lcr_ratio < 1.0
  - bank.is_regulated == true
then:
  - flag: "LIQUIDITY_COVERAGE_BELOW_THRESHOLD"
  - require: "INCREASE_LIQUID_ASSETS"
explain:
  reason_codes: ["LIQUIDITY_SHORTAGE", "LCR_THRESHOLD_BREACH", "REGULATORY_REQUIREMENT"]
  description: "Bank liquidity coverage below regulatory threshold"
  confidence: 0.95
  processing_method: "ENHANCED_NLP"`
  },
  Privacy: {
    name: 'PRIVACY_DATA_CONSENT_{country}_v1',
    description: 'Data consent requirements for {country} organizations',
    code: `# Privacy Data Consent Rule for {country}
rule: PRIVACY_DATA_CONSENT_{country}_v1
jurisdiction: {country}
domain: Privacy
metadata:
  ko_ref: KO-PRIVACY-CONSENT-{country}-v1
  source: {regulator}
  effective_date: 2025-01-01
  confidence: High
when:
  - user.data_processed == true
  - user.consent_given == false
  - user.data_type == "PERSONAL"
then:
  - flag: "CONSENT_REQUIRED"
  - require: "OBTAIN_EXPLICIT_CONSENT"
explain:
  reason_codes: ["MISSING_CONSENT", "PERSONAL_DATA_PROCESSING", "REGULATORY_COMPLIANCE"]
  description: "Explicit consent required for processing personal data"
  confidence: 0.85
  processing_method: "ENHANCED_NLP"`
  },
  Crypto: {
    name: 'CRYPTO_TRANSACTION_MONITORING_{country}_v1',
    description: 'Cryptocurrency transaction monitoring for {country}',
    code: `# Crypto Transaction Monitoring Rule for {country}
rule: CRYPTO_TRANSACTION_MONITORING_{country}_v1
jurisdiction: {country}
domain: Crypto
metadata:
  ko_ref: KO-CRYPTO-MONITOR-{country}-v1
  source: {regulator}
  effective_date: 2025-01-01
  confidence: High
when:
  - transaction.is_crypto == true
  - transaction.amount > 5000
  - transaction.wallet.is_unverified == true
then:
  - flag: "SUSPICIOUS_CRYPTO_TRANSACTION"
  - require: "ENHANCED_CRYPTO_VERIFICATION"
explain:
  reason_codes: ["CRYPTO_THRESHOLD", "UNVERIFIED_WALLET", "SUSPICIOUS_PATTERN"]
  description: "Suspicious cryptocurrency transaction detected"
  confidence: 0.88
  processing_method: "ENHANCED_NLP"`
  },
  GDPR: {
    name: 'GDPR_DATA_SUBJECT_RIGHTS_{country}_v1',
    description: 'GDPR data subject rights enforcement for {country}',
    code: `# GDPR Data Subject Rights Rule for {country}
rule: GDPR_DATA_SUBJECT_RIGHTS_{country}_v1
jurisdiction: {country}
domain: GDPR
metadata:
  ko_ref: KO-GDPR-RIGHTS-{country}-v1
  source: {regulator}
  effective_date: 2025-01-01
  confidence: High
when:
  - user.data_access_request == true
  - organization.response_time > 30
  - organization.is_gdpr_compliant == false
then:
  - flag: "GDPR_COMPLIANCE_VIOLATION"
  - require: "IMMEDIATE_DATA_ACCESS"
explain:
  reason_codes: ["GDPR_VIOLATION", "ACCESS_RIGHTS", "RESPONSE_TIME_EXCEEDED"]
  description: "GDPR data subject rights violation detected"
  confidence: 0.92
  processing_method: "ENHANCED_NLP"`
  },
  Securities: {
    name: 'SECURITIES_INSIDER_TRADING_{country}_v1',
    description: 'Insider trading detection for {country} securities markets',
    code: `# Securities Insider Trading Rule for {country}
rule: SECURITIES_INSIDER_TRADING_{country}_v1
jurisdiction: {country}
domain: Securities
metadata:
  ko_ref: KO-SEC-INSIDER-{country}-v1
  source: {regulator}
  effective_date: 2025-01-01
  confidence: High
when:
  - trade.is_insider == true
  - trade.volume > 10000
  - trade.price_sensitivity == "HIGH"
then:
  - flag: "POTENTIAL_INSIDER_TRADING"
  - require: "INSIDER_TRADING_INVESTIGATION"
explain:
  reason_codes: ["INSIDER_TRADING", "VOLUME_THRESHOLD", "PRICE_SENSITIVITY"]
  description: "Potential insider trading activity detected"
  confidence: 0.93
  processing_method: "ENHANCED_NLP"`
  }
}

// Regulator mapping for different countries and domains
const regulators = {
  US: { AML: 'FinCEN', Banking: 'OCC', Privacy: 'FTC', Securities: 'SEC', Crypto: 'CFTC' },
  CA: { AML: 'FINTRAC', Banking: 'OSFI', Privacy: 'OPC', Securities: 'CSA', Crypto: 'CSA' },
  GB: { AML: 'FCA', Banking: 'PRA', Privacy: 'ICO', Securities: 'FCA', Crypto: 'FCA' },
  DE: { AML: 'BaFin', Banking: 'Bundesbank', Privacy: 'BfDI', Securities: 'BaFin', Crypto: 'BaFin' },
  FR: { AML: 'Tracfin', Banking: 'ACPR', Privacy: 'CNIL', Securities: 'AMF', Crypto: 'AMF' },
  IT: { AML: 'UIF', Banking: 'Bank of Italy', Privacy: 'GPDP', Securities: 'CONSOB', Crypto: 'CONSOB' },
  ES: { AML: 'SEPBLAC', Banking: 'Bank of Spain', Privacy: 'AEPD', Securities: 'CNMV', Crypto: 'CNMV' },
  NL: { AML: 'FIU-NL', Banking: 'DNB', Privacy: 'AP', Securities: 'AFM', Crypto: 'AFM' },
  CH: { AML: 'MROS', Banking: 'FINMA', Privacy: 'FDPIC', Securities: 'FINMA', Crypto: 'FINMA' },
  DEFAULT: { AML: 'Central Bank', Banking: 'Central Bank', Privacy: 'Data Protection Authority', Securities: 'Securities Commission', Crypto: 'Financial Regulator' }
}

async function main() {
  console.log('🌱 Seeding DSL rules for 51 countries...')
  
  try {
    // Clear existing data in correct order to handle foreign key constraints
    await prisma.regulatorySignature.deleteMany()
    await prisma.zKProof.deleteMany()
    await prisma.deploymentRecord.deleteMany()
    await prisma.certification.deleteMany()
    await prisma.decisionBundle.deleteMany()
    await prisma.ruleVersion.deleteMany()
    await prisma.dSLRule.deleteMany()
    await prisma.knowledgeObject.deleteMany()
    
    console.log('🗑️  Cleared existing data')
    
    for (const country of countries) {
      console.log(`📍 Processing ${country.name} (${country.code})...`)
      
      for (const domain of country.domains) {
        const template = ruleTemplates[domain as keyof typeof ruleTemplates]
        if (!template) continue
        
        const regulatorMap = regulators[country.code as keyof typeof regulators] || regulators.DEFAULT
        const regulator = regulatorMap[domain as keyof typeof regulatorMap] || 'Regulatory Authority'
        
        // Create Knowledge Object
        const knowledgeObject = await prisma.knowledgeObject.create({
          data: {
            name: `${domain.toUpperCase()} Regulatory Framework - ${country.name}`,
            description: template.description.replace('{country}', country.name),
            type: 'REGULATION',
            source: regulator,
            content: `Regulatory text for ${domain} in ${country.name} governing financial compliance and regulatory requirements.`,
            version: 'v1.0',
            jurisdiction: country.name,
            category: domain.toUpperCase(),
            trustTier: 'T1',
            status: 'ACTIVE'
          }
        })
        
        // Create DSL Rule
        const dslRule = await prisma.dSLRule.create({
          data: {
            name: template.name.replace('{country}', country.code),
            description: template.description.replace('{country}', country.name),
            code: template.code
              .replace(/{country}/g, country.name)
              .replace(/{regulator}/g, regulator),
            language: 'GOSRT_DSL',
            version: 'v1.0',
            status: 'ACTIVE',
            knowledgeObjectId: knowledgeObject.id,
            compiledAt: new Date()
          }
        })
        
        // Create a Rule Version
        await prisma.ruleVersion.create({
          data: {
            dslRuleId: dslRule.id,
            version: 'v1.0',
            code: dslRule.code,
            status: 'CHAMPION',
            isActive: true
          }
        })
        
        // Create a Decision Bundle
        await prisma.decisionBundle.create({
          data: {
            name: `${domain.toUpperCase()} Compliance Decision - ${country.code}`,
            description: `Automated compliance decision for ${domain} regulations in ${country.name}`,
            decisionData: JSON.stringify({
              ruleId: dslRule.id,
              jurisdiction: country.name,
              domain: domain.toUpperCase(),
              timestamp: new Date().toISOString()
            }),
            explanation: `Decision based on ${domain.toUpperCase()} regulatory requirements for ${country.name}`,
            confidence: 0.85 + Math.random() * 0.1,
            status: 'COMPLETED',
            dslRuleId: dslRule.id
          }
        })
        
        console.log(`  ✅ Created ${domain.toUpperCase()} rule for ${country.name}`)
      }
    }
    
    console.log('🎉 Successfully seeded DSL rules for all 51 countries!')
    console.log('📊 Summary:')
    
    const totalRules = await prisma.dSLRule.count()
    const totalKnowledgeObjects = await prisma.knowledgeObject.count()
    const totalDecisionBundles = await prisma.decisionBundle.count()
    
    console.log(`   - DSL Rules: ${totalRules}`)
    console.log(`   - Knowledge Objects: ${totalKnowledgeObjects}`)
    console.log(`   - Decision Bundles: ${totalDecisionBundles}`)
    
  } catch (error) {
    console.error('❌ Error seeding data:', error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })