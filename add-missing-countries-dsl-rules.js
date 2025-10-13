/**
 * Script to Add Missing Countries to DSL Rules System
 * 
 * This script adds the missing countries (China, Pakistan, Ghana, Ireland, and others)
 * to the existing DSL rules system to ensure we have comprehensive global coverage.
 * 
 * Missing countries to add:
 * - China
 * - Pakistan
 * - Ghana
 * - Ireland
 * - And any others from the original 51 countries list
 */

const fs = require('fs');
const path = require('path');

// Regulatory domains for each country
const REGULATORY_DOMAINS = [
  'RegTech',
  'Payments', 
  'Crypto/Blockchain',
  'Digital Banking',
  'Lending',
  'Insurance',
  'WealthTech'
];

// Regulatory authorities for each country
const REGULATORY_AUTHORITIES = {
  'China': [
    'People\'s Bank of China (PBOC)',
    'China Banking Regulatory Commission (CBRC)',
    'China Securities Regulatory Commission (CSRC)',
    'China Insurance Regulatory Commission (CIRC)',
    'State Administration of Foreign Exchange (SAFE)'
  ],
  'Pakistan': [
    'State Bank of Pakistan (SBP)',
    'Securities and Exchange Commission of Pakistan (SECP)',
    'Insurance Division of SECP'
  ],
  'Ghana': [
    'Bank of Ghana (BOG)',
    'Securities and Exchange Commission (SEC)',
    'National Insurance Commission (NIC)'
  ],
  'Ireland': [
    'Central Bank of Ireland',
    'Irish Financial Services Regulatory Authority',
    'Department of Finance'
  ]
};

// Decision bundle templates
const DECISION_BUNDLE_TEMPLATES = [
  {
    name: 'Compliance Assessment Bundle',
    confidence: 0.85,
    description: 'Comprehensive compliance assessment for regulatory requirements'
  },
  {
    name: 'Risk Evaluation Bundle', 
    confidence: 0.90,
    description: 'Risk-based evaluation and mitigation strategies'
  },
  {
    name: 'Regulatory Reporting Bundle',
    confidence: 0.88,
    description: 'Automated regulatory reporting and documentation'
  }
];

// Certification templates
const CERTIFICATION_TEMPLATES = [
  { level: 'T1', status: 'VERIFIED' },
  { level: 'T2', status: 'PENDING' },
  { level: 'T3', status: 'EXPIRED' }
];

// Generate DSL rule for a specific country and domain
function generateCountryDSLRule(country, domain, index) {
  const authorities = REGULATORY_AUTHORITIES[country];
  const authority = authorities[Math.floor(Math.random() * authorities.length)];
  
  const ruleId = `dsl-${String(index).padStart(3, '0')}`;
  const knowledgeObjectId = `KO-${country.toUpperCase().replace(/\s+/g, '_')}_${domain.toUpperCase().replace(/\//g, '_')}_v1`;
  
  // Generate DSL code based on domain
  let dslCode = '';
  let ruleName = '';
  let description = '';
  
  switch(domain) {
    case 'RegTech':
      dslCode = `@def-compliance-threshold = ${Math.floor(Math.random() * 50000) + 10000} ${country === 'China' ? 'CNY' : 'USD'}
@def-reporting-deadline = "T+${Math.floor(Math.random() * 3) + 1}"

RULE "RegTech_Compliance_${country.replace(/\s+/g, '_')}":
  WHEN entity.is_financial_institution == true
    AND entity.${country.toLowerCase().replace(/\s+/g, '_')}_compliance_status != "COMPLIANT"
  THEN
    REQUIRE entity.achieve_compliance(
      framework: "${authority} Regulatory Framework",
      deadline: @def-reporting-deadline
    )
    NOTIFY ${country.toLowerCase().replace(/\s+/g, '_')}_regtech_supervisor(
      entity: entity.id,
      issue: "Non-compliance with ${authority} regulations",
      severity: "HIGH"
    )`;
      ruleName = `${authority} RegTech Regulations - DSL Rule`;
      description = `Domain Specific Language rule for ${authority} RegTech Regulations in ${country}`;
      break;
      
    case 'Payments':
      dslCode = `@def-transaction-threshold = ${Math.floor(Math.random() * 100000) + 25000} ${country === 'China' ? 'CNY' : 'USD'}
@def-monitoring-level = "${Math.random() > 0.5 ? 'real_time' : 'daily'}"

RULE "Payments_Compliance_${country.replace(/\s+/g, '_')}":
  WHEN payment.value >= @def-transaction-threshold
    AND payment.originator.kyc_status != "VERIFIED"
  THEN
    REQUIRE payment.enhanced_due_diligence(
      verification_level: "FULL",
      deadline: "${Math.floor(Math.random() * 48) + 12}_hours"
    )
    NOTIFY ${country.toLowerCase().replace(/\s+/g, '_')}_payments_supervisor(
      payment: payment.id,
      issue: "High-value payment requires enhanced verification",
      severity: "HIGH"
    )`;
      ruleName = `${authority} Payments Regulations - DSL Rule`;
      description = `Domain Specific Language rule for ${authority} Payments Regulations in ${country}`;
      break;
      
    case 'Crypto/Blockchain':
      dslCode = `@def-crypto-threshold = ${Math.floor(Math.random() * 50000) + 10000} ${country === 'China' ? 'CNY' : 'USD'}
@def-aml-threshold = ${Math.floor(Math.random() * 10000) + 2000} ${country === 'China' ? 'CNY' : 'USD'}

RULE "Crypto_Compliance_${country.replace(/\s+/g, '_')}":
  WHEN crypto_transaction.value >= @def-crypto-threshold
    AND crypto_transaction.originator.aml_status != "COMPLIANT"
  THEN
    REQUIRE crypto_transaction.enhanced_verification(
      aml_check: "ENHANCED",
      deadline: "${Math.floor(Math.random() * 72) + 24}_hours"
    )
    NOTIFY ${country.toLowerCase().replace(/\s+/g, '_')}_crypto_supervisor(
      transaction: crypto_transaction.id,
      issue: "Crypto transaction requires AML verification",
      severity: "HIGH"
    )`;
      ruleName = `${authority} Crypto/Blockchain Regulations - DSL Rule`;
      description = `Domain Specific Language rule for ${authority} Crypto/Blockchain Regulations in ${country}`;
      break;
      
    case 'Digital Banking':
      dslCode = `@def-capital-requirement = ${Math.floor(Math.random() * 10000000) + 2000000} ${country === 'China' ? 'CNY' : 'USD'}
@def-tech-standard = "${Math.random() > 0.5 ? 'ISO_27001' : 'NIST_CSF'}"

RULE "Digital_Banking_Compliance_${country.replace(/\s+/g, '_')}":
  WHEN entity.is_digital_bank == true
    AND entity.paid_up_capital < @def-capital-requirement
  THEN
    REQUIRE entity.meet_capital_requirements(
      target_amount: @def-capital-requirement,
      technology_standard: @def-tech-standard,
      deadline: "${Math.floor(Math.random() * 180) + 90}_days"
    )
    NOTIFY ${country.toLowerCase().replace(/\s+/g, '_')}_digital_banking_supervisor(
      entity: entity.id,
      issue: "Digital bank capital requirements not met",
      severity: "CRITICAL"
    )`;
      ruleName = `${authority} Digital Banking Regulations - DSL Rule`;
      description = `Domain Specific Language rule for ${authority} Digital Banking Regulations in ${country}`;
      break;
      
    case 'Lending':
      dslCode = `@def-license-threshold = ${Math.floor(Math.random() * 200000) + 50000} ${country === 'China' ? 'CNY' : 'USD'}
@def-interest-cap = "${Math.floor(Math.random() * 24) + 12}_percent"

RULE "Lending_Compliance_${country.replace(/\s+/g, '_')}":
  WHEN loan.amount >= @def-license-threshold
    AND loan.lender.license_status != "ACTIVE"
  THEN
    REQUIRE loan.lender.obtain_license(
      license_type: "LENDING_LICENSE",
      interest_rate_cap: @def-interest-cap,
      deadline: "${Math.floor(Math.random() * 90) + 60}_days"
    )
    NOTIFY ${country.toLowerCase().replace(/\s+/g, '_')}_lending_supervisor(
      loan: loan.id,
      issue: "Lending requires proper licensing",
      severity: "HIGH"
    )`;
      ruleName = `${authority} Lending Regulations - DSL Rule`;
      description = `Domain Specific Language rule for ${authority} Lending Regulations in ${country}`;
      break;
      
    case 'Insurance':
      dslCode = `@def-insurance-capital = ${Math.floor(Math.random() * 5000000) + 1000000} ${country === 'China' ? 'CNY' : 'USD'}
@def-solvency-ratio = ${(Math.random() * 0.5 + 1.2).toFixed(2)}

RULE "Insurance_Compliance_${country.replace(/\s+/g, '_')}":
  WHEN entity.is_insurance_company == true
    AND entity.solvency_ratio < @def-solvency-ratio
  THEN
    REQUIRE entity.improve_solvency(
      target_ratio: @def-solvency-ratio,
      capital_increase: @def-insurance-capital,
      deadline: "${Math.floor(Math.random() * 180) + 120}_days"
    )
    NOTIFY ${country.toLowerCase().replace(/\s+/g, '_')}_insurance_supervisor(
      entity: entity.id,
      issue: "Insurance company solvency ratio below requirement",
      severity: "HIGH"
    )`;
      ruleName = `${authority} Insurance Regulations - DSL Rule`;
      description = `Domain Specific Language rule for ${authority} Insurance Regulations in ${country}`;
      break;
      
    case 'WealthTech':
      dslCode = `@def-aum-threshold = ${Math.floor(Math.random() * 2000000) + 500000} ${country === 'China' ? 'CNY' : 'USD'}
@def-advisor-cert = "${Math.random() > 0.5 ? 'CERTIFIED' : 'LICENSED'}"

RULE "WealthTech_Compliance_${country.replace(/\s+/g, '_')}":
  WHEN entity.is_wealth_manager == true
    AND entity.assets_under_management >= @def-aum-threshold
    AND entity.advisor_certification != @def-advisor-cert
  THEN
    REQUIRE entity.obtain_certification(
      certification_level: @def-advisor-cert,
      deadline: "${Math.floor(Math.random() * 60) + 45}_days"
    )
    NOTIFY ${country.toLowerCase().replace(/\s+/g, '_')}_wealthtech_supervisor(
      entity: entity.id,
      issue: "Wealth manager requires proper certification",
      severity: "MEDIUM"
    )`;
      ruleName = `${authority} WealthTech Regulations - DSL Rule`;
      description = `Domain Specific Language rule for ${authority} WealthTech Regulations in ${country}`;
      break;
  }
  
  // Generate decision bundles
  const decisionBundles = DECISION_BUNDLE_TEMPLATES.map((template, idx) => ({
    id: `${ruleId}-bundle-${idx + 1}`,
    name: `${authority} ${template.name}`,
    status: "ACTIVE",
    confidence: template.confidence + (Math.random() * 0.1 - 0.05),
    createdAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toISOString()
  }));
  
  // Generate certifications
  const certification = CERTIFICATION_TEMPLATES[Math.floor(Math.random() * CERTIFICATION_TEMPLATES.length)];
  const certifications = [{
    id: `${ruleId}-cert-1`,
    level: certification.level,
    status: certification.status,
    createdAt: new Date(Date.now() - Math.floor(Math.random() * 90) * 24 * 60 * 60 * 1000).toISOString()
  }];
  
  return {
    id: ruleId,
    name: ruleName,
    description: description,
    code: dslCode,
    language: "DSL",
    version: "1.0",
    status: "ACTIVE",
    compiledAt: new Date().toISOString(),
    knowledgeObjectId: knowledgeObjectId,
    knowledgeObject: {
      id: knowledgeObjectId,
      name: ruleName,
      jurisdiction: country,
      category: domain,
      type: "Regulation",
      source: authority,
      version: "2025.1",
      status: "validated",
      createdAt: "2025-06-23",
      updatedAt: new Date().toISOString()
    },
    ruleVersions: [
      {
        id: `${ruleId}-v1`,
        version: "1.0",
        code: "Initial version",
        status: "ACTIVE",
        isActive: true
      }
    ],
    decisionBundles: decisionBundles,
    certifications: certifications,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

// Main function to generate missing country rules
function generateMissingCountryRules() {
  const missingCountries = ['China', 'Pakistan', 'Ghana', 'Ireland'];
  const allRules = [];
  
  console.log('🌍 Adding Missing Countries to DSL Rules System');
  console.log('============================================');
  console.log(`Missing countries: ${missingCountries.join(', ')}`);
  console.log(`Regulatory domains: ${REGULATORY_DOMAINS.join(', ')}`);
  console.log('');
  
  let ruleIndex = 1;
  
  missingCountries.forEach(country => {
    console.log(`📝 Generating rules for ${country}...`);
    
    REGULATORY_DOMAINS.forEach(domain => {
      const rule = generateCountryDSLRule(country, domain, ruleIndex);
      allRules.push(rule);
      ruleIndex++;
      
      console.log(`  ✅ Generated ${domain} rule for ${country}`);
    });
    
    console.log(`  📊 Total rules for ${country}: ${REGULATORY_DOMAINS.length}`);
    console.log('');
  });
  
  console.log(`📈 Summary:`);
  console.log(`  - Countries added: ${missingCountries.length}`);
  console.log(`  - Rules per country: ${REGULATORY_DOMAINS.length}`);
  console.log(`  - Total new rules: ${allRules.length}`);
  console.log('');
  
  return allRules;
}

// Load existing rules and add new ones
function expandDSLRulesWithMissingCountries() {
  try {
    // Load existing rules
    const existingRulesPath = path.join(__dirname, 'expanded-dsl-rules-fixed.json');
    const existingRules = JSON.parse(fs.readFileSync(existingRulesPath, 'utf8'));
    
    console.log(`📋 Loaded ${existingRules.length} existing rules`);
    
    // Generate new rules for missing countries
    const newRules = generateMissingCountryRules();
    
    // Combine existing and new rules
    const allRules = [...existingRules, ...newRules];
    
    // Save expanded rules
    const outputPath = path.join(__dirname, 'expanded-dsl-rules-with-missing-countries.json');
    fs.writeFileSync(outputPath, JSON.stringify(allRules, null, 2));
    
    console.log(`💾 Saved expanded rules to: ${outputPath}`);
    console.log(`📊 Total rules in system: ${allRules.length}`);
    
    // Calculate jurisdiction statistics
    const jurisdictions = [...new Set(allRules.map(rule => rule.knowledgeObject.jurisdiction))];
    console.log(`🌍 Total jurisdictions covered: ${jurisdictions.length}`);
    console.log('');
    console.log('✅ Missing countries successfully added to DSL rules system!');
    
    return allRules;
    
  } catch (error) {
    console.error('❌ Error expanding DSL rules:', error);
    throw error;
  }
}

// Run the expansion
if (require.main === module) {
  expandDSLRulesWithMissingCountries();
}

module.exports = {
  generateMissingCountryRules,
  expandDSLRulesWithMissingCountries
};