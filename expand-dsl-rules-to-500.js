/**
 * DSL Rules Expansion Script - 500+ Rules
 * 
 * This script expands the DSL rules from 224 to 500+ by adding more detailed
 * and specialized rules for each jurisdiction and domain.
 */

const fs = require('fs');
const path = require('path');

// Load existing rules
const existingRulesPath = path.join(__dirname, 'global-dsl-rules.json');
const existingRules = JSON.parse(fs.readFileSync(existingRulesPath, 'utf8'));

// Additional specialized rule templates
const specializedRuleTemplates = {
  'RegTech': {
    'data_protection': (jurisdiction) => `@def-data-breach-threshold = 1000_records
@def-notification-deadline = "72_hours"

RULE "Data_Protection_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN entity.data_breach.records_affected >= @def-data-breach-threshold
    AND entity.data_breach.notified == false
  THEN
    REQUIRE entity.notify_data_breach(
      affected_records: entity.data_breach.records_affected,
      deadline: @def-notification-deadline
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_data_protection_authority(
      entity: entity.id,
      issue: "Data breach notification required",
      severity: "HIGH"
    )`,
    'cybersecurity': (jurisdiction) => `@def-cybersecurity-standard = "ISO_27001"
@def-penetration-test-frequency = "12_months"

RULE "Cybersecurity_Compliance_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN entity.is_financial_institution == true
    AND entity.cybersecurity_certification != @def-cybersecurity-standard
  THEN
    REQUIRE entity.obtain_cybersecurity_certification(
      standard: @def-cybersecurity-standard,
      deadline: "180_days"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_cybersecurity_regulator(
      entity: entity.id,
      issue: "Cybersecurity certification required",
      severity: "MEDIUM"
    )`,
    'reporting': (jurisdiction) => `@def-reporting-frequency = "quarterly"
@def-accuracy-threshold = 0.95

RULE "Regulatory_Reporting_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN entity.regulatory_reports.accuracy < @def-accuracy-threshold
    AND entity.regulatory_reports.frequency != @def-reporting-frequency
  THEN
    REQUIRE entity.improve_reporting(
      target_accuracy: @def-accuracy-threshold,
      frequency: @def-reporting-frequency,
      deadline: "30_days"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_regulatory_authority(
      entity: entity.id,
      issue: "Regulatory reporting quality below threshold",
      severity: "MEDIUM"
    )`
  },
  'Payments': {
    'cross_border': (jurisdiction) => `@def-cross-border-threshold = 15000 USD
@def-transaction-monitoring = "real_time"

RULE "Cross_Border_Payments_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN payment.is_cross_border == true
    AND payment.value >= @def-cross-border-threshold
    AND payment.originator.country != payment.beneficiary.country
  THEN
    REQUIRE payment.enhanced_due_diligence(
      monitoring_level: @def-transaction-monitoring,
      deadline: "24_hours"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_cross_border_authority(
      payment: payment.id,
      issue: "High-value cross-border payment requires enhanced monitoring",
      severity: "HIGH"
    )`,
    'instant': (jurisdiction) => `@def-instant-payment-limit = 25000 USD
@def-fraud-detection-threshold = 0.7

RULE "Instant_Payment_Monitoring_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN payment.is_instant == true
    AND payment.value >= @def-instant-payment-limit
    AND payment.fraud_score >= @def-fraud-detection-threshold
  THEN
    BLOCK "Instant payment flagged for potential fraud"
    REQUIRE payment.manual_review(
      review_type: "fraud_investigation",
      deadline: "1_hour"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_payment_fraud_unit(
      payment: payment.id,
      issue: "High-risk instant payment detected",
      severity: "CRITICAL"
    )`,
    'settlement': (jurisdiction) => `@def-settlement-time-limit = "T+1"
@def-liquidity-requirement = 0.1

RULE "Payment_Settlement_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN payment.settlement_time > @def-settlement-time-limit
    AND payment.processor.liquidity_ratio < @def-liquidity-requirement
  THEN
    REQUIRE payment.processor.improve_liquidity(
      target_ratio: @def-liquidity-requirement,
      deadline: "24_hours"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_settlement_authority(
      payment: payment.id,
      issue: "Payment settlement delay due to insufficient liquidity",
      severity: "HIGH"
    )`
  },
  'Crypto/Blockchain': {
    'defi': (jurisdiction) => `@def-defi-pool-threshold = 100000 USD
@def-audit-requirement = "SMART_CONTRACT_AUDIT"

RULE "DeFi_Pool_Compliance_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN defi_pool.total_value_locked >= @def-defi-pool-threshold
    AND defi_pool.smart_contract_audit != @def-audit-requirement
  THEN
    BLOCK "DeFi pool requires smart contract audit"
    REQUIRE defi_pool.obtain_audit(
      audit_type: @def-audit-requirement,
      deadline: "30_days"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_defi_regulator(
      pool: defi_pool.id,
      issue: "DeFi pool operating without proper audit",
      severity: "HIGH"
    )`,
    'nft': (jurisdiction) => `@def-nft-transaction-threshold = 50000 USD
@def-kyc-verification = "ENHANCED"

RULE "NFT_Transaction_Monitoring_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN nft_transaction.value >= @def-nft-transaction-threshold
    AND nft_transaction.buyer.verification_level != @def-kyc-verification
  THEN
    REQUIRE nft_transaction.buyer.enhanced_verification(
      verification_level: @def-kyc-verification,
      deadline: "48_hours"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_nft_regulator(
      transaction: nft_transaction.id,
      issue: "High-value NFT transaction without proper verification",
      severity: "MEDIUM"
    )`,
    'staking': (jurisdiction) => `@def-staking-reward-threshold = 10000 USD
@def-tax-reporting-requirement = "ANNUAL"

RULE "Crypto_Staking_Tax_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN crypto_staking.annual_rewards >= @def-staking-reward-threshold
    AND crypto_staking.tax_reported == false
  THEN
    REQUIRE crypto_staking.report_tax(
      reporting_frequency: @def-tax-reporting-requirement,
      deadline: "90_days"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_tax_authority(
      staking: crypto_staking.id,
      issue: "Crypto staking rewards require tax reporting",
      severity: "MEDIUM"
    )`
  },
  'Digital Banking': {
    'neobank': (jurisdiction) => `@def-neobank-capital-requirement = 10000000 USD
@def-digital-onboarding-approval = "AUTOMATED"

RULE "Neobank_Licensing_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN entity.is_neobank == true
    AND entity.paid_up_capital < @def-neobank-capital-requirement
  THEN
    BLOCK "Neobank requires higher capital requirements"
    REQUIRE entity.increase_capital(
      target_amount: @def-neobank-capital-requirement,
      deadline: "180_days"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_neobank_regulator(
      entity: entity.id,
      issue: "Insufficient capital for neobank licensing",
      severity: "CRITICAL"
    )`,
    'api_banking': (jurisdiction) => `@def-api-security-standard = "OWASP_TOP_10"
@def-rate-limiting = "1000_requests_per_minute"

RULE "API_Banking_Security_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN digital_bank.api.security_compliance != @def-api-security-standard
    AND digital_bank.api.rate_limiting > @def-rate-limiting
  THEN
    REQUIRE digital_bank.api.improve_security(
      security_standard: @def-api-security-standard,
      rate_limit: @def-rate-limiting,
      deadline: "14_days"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_api_security_regulator(
      bank: digital_bank.id,
      issue: "API banking security below standards",
      severity: "HIGH"
    )`,
    'open_banking': (jurisdiction) => `@def-open-banking-consent = "EXPLICIT"
@def-third-party-validation = "CERTIFIED"

RULE "Open_Banking_Compliance_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN open_banking_request.consent_type != @def-open-banking-consent
    AND open_banking_request.third_party.validation != @def-third-party-validation
  THEN
    BLOCK "Open banking request requires explicit consent"
    REQUIRE open_banking_request.validate_consent(
      consent_type: @def-open-banking-consent,
      third_party_validation: @def-third-party-validation,
      deadline: "1_hour"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_open_banking_regulator(
      request: open_banking_request.id,
      issue: "Open banking request without proper consent",
      severity: "HIGH"
    )`
  },
  'Lending': {
    'peer_to_peer': (jurisdiction) => `@def-p2p-lending-limit = 25000 USD
@def-borrower-verification = "COMPREHENSIVE"

RULE "P2P_Lending_Compliance_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN p2p_loan.amount >= @def-p2p-lending-limit
    AND p2p_loan.borrower.verification_level != @def-borrower-verification
  THEN
    REQUIRE p2p_loan.borrower.enhanced_verification(
      verification_level: @def-borrower-verification,
      deadline: "24_hours"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_p2p_lending_regulator(
      loan: p2p_loan.id,
      issue: "P2P lending requires comprehensive borrower verification",
      severity: "MEDIUM"
    )`,
    'mortgage': (jurisdiction) => `@def-mortgage-ltv-ratio = 0.8
@def-affordability-check = "STRICT"

RULE "Mortgage_Lending_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN mortgage.loan_to_value_ratio > @def-mortgage-ltv-ratio
    AND mortgage.affordability_check != @def-affordability-check
  THEN
    REQUIRE mortgage.adjust_terms(
      max_ltv_ratio: @def-mortgage-ltv-ratio,
      affordability_check: @def-affordability-check,
      deadline: "7_days"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_mortgage_regulator(
      loan: mortgage.id,
      issue: "Mortgage terms exceed regulatory limits",
      severity: "HIGH"
    )`,
    'small_business': (jurisdiction) => `@def-sbl-approval-threshold = 50000 USD
@def-collateral-requirement = 0.5

RULE "Small_Business_Lending_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN sbl.amount >= @def-sbl-approval-threshold
    AND sbl.collateral_ratio < @def-collateral-requirement
  THEN
    REQUIRE sbl.increase_collateral(
      min_ratio: @def-collateral-requirement,
      deadline: "14_days"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_sbl_regulator(
      loan: sbl.id,
      issue: "Small business loan requires additional collateral",
      severity: "MEDIUM"
    )`
  },
  'Insurance': {
    'insurtech': (jurisdiction) => `@def-insurtech-capital = 1500000 USD
@def-algorithm-validation = "INDEPENDENT"

RULE "Insurtech_Licensing_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN entity.is_insurtech == true
    AND entity.paid_up_capital < @def-insurtech-capital
  THEN
    BLOCK "Insurtech requires minimum capital"
    REQUIRE entity.increase_capital(
      target_amount: @def-insurtech-capital,
      deadline: "120_days"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_insurtech_regulator(
      entity: entity.id,
      issue: "Insufficient capital for insurtech licensing",
      severity: "HIGH"
    )`,
    'parametric': (jurisdiction) => `@def-parametric-payout-threshold = 100000 USD
@def-trigger-validation = "INDEPENDENT"

RULE "Parametric_Insurance_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN parametric_policy.payout_amount >= @def-parametric-payout-threshold
    AND parametric_policy.trigger_validation != @def-trigger-validation
  THEN
    REQUIRE parametric_policy.validate_trigger(
      validation_type: @def-trigger-validation,
      deadline: "7_days"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_parametric_insurance_regulator(
      policy: parametric_policy.id,
      issue: "Parametric insurance trigger requires validation",
      severity: "MEDIUM"
    )`,
    'usage_based': (jurisdiction) => `@def-ubi-data-collection = "CONSENTED"
@def-privacy-compliance = "GDPR"

RULE "Usage_Based_Insurance_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN ubi_policy.data_collection_consent != @def-ubi-data-collection
    AND ubi_policy.privacy_compliance != @def-privacy-compliance
  THEN
    REQUIRE ubi_policy.update_privacy_settings(
      data_consent: @def-ubi-data-collection,
      privacy_compliance: @def-privacy-compliance,
      deadline: "14_days"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_privacy_regulator(
      policy: ubi_policy.id,
      issue: "Usage-based insurance requires proper data consent",
      severity: "MEDIUM"
    )`
  },
  'WealthTech': {
    'robo_advisory': (jurisdiction) => `@def-robo-advisor-aum = 50000000 USD
@def-algorithm-approval = "REGULATORY"

RULE "Robo_Advisory_Compliance_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN robo_advisor.assets_under_management >= @def-robo-advisor-aum
    AND robo_advisor.algorithm_approval != @def-algorithm-approval
  THEN
    REQUIRE robo_advisor.obtain_algorithm_approval(
      approval_type: @def-algorithm-approval,
      deadline: "90_days"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_robo_advisory_regulator(
      advisor: robo_advisor.id,
      issue: "Robo advisor requires regulatory algorithm approval",
      severity: "HIGH"
    )`,
    'esg_investing': (jurisdiction) => `@def-esg-disclosure-requirement = "DETAILED"
@def-greenwashing-prevention = "VERIFIED"

RULE "ESG_Investing_Compliance_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN esg_fund.disclosure_level != @def-esg-disclosure-requirement
    AND esg_fund.greenwashing_check != @def-greenwashing-prevention
  THEN
    REQUIRE esg_fund.improve_disclosure(
      disclosure_level: @def-esg-disclosure-requirement,
      greenwashing_prevention: @def-greenwashing-prevention,
      deadline: "30_days"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_esg_regulator(
      fund: esg_fund.id,
      issue: "ESG fund requires improved disclosure and greenwashing prevention",
      severity: "MEDIUM"
    )`,
    'fractional': (jurisdiction) => `@def-fractional-investment-limit = 10000 USD
@def-investor-protection = "ENHANCED"

RULE "Fractional_Investing_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN fractional_investment.amount >= @def-fractional-investment-limit
    AND fractional_investment.investor.protection_level != @def-investor-protection
  THEN
    REQUIRE fractional_investment.enhance_investor_protection(
      protection_level: @def-investor-protection,
      deadline: "7_days"
    )
    NOTIFY ${jurisdiction.replace(/\s+/g, '_').toLowerCase()}_fractional_investing_regulator(
      investment: fractional_investment.id,
      issue: "Fractional investment requires enhanced investor protection",
      severity: "MEDIUM"
    )`
  }
};

// Create specialized DSL rule
const createSpecializedDSLRule = (id, name, description, code, jurisdiction, domain, status = "ACTIVE") => {
  const koId = `KO-${jurisdiction.replace(/\s+/g, '_').toUpperCase()}_${domain.replace(/\//, '_').replace(/\s+/g, '_').toUpperCase()}_v1`;
  const ruleId = `dsl-${id.toString().padStart(3, '0')}`;
  
  return {
    id: ruleId,
    name: name,
    description: description,
    code: code,
    language: "DSL",
    version: "1.0",
    status: status,
    compiledAt: "2025-06-23T10:00:00Z",
    knowledgeObjectId: koId,
    knowledgeObject: {
      id: koId,
      name: name,
      jurisdiction: jurisdiction,
      category: domain,
      type: "Regulation",
      source: getRegulatorForJurisdiction(jurisdiction, domain),
      version: "2025.1",
      status: "validated",
      createdAt: "2025-06-23",
      updatedAt: "2025-06-23T10:00:00Z"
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
    decisionBundles: [
      {
        id: `bundle-${id.toString().padStart(3, '0')}`,
        name: `${name} Bundle`,
        status: "ACTIVE",
        confidence: 0.95,
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    certifications: [
      {
        id: `cert-${id.toString().padStart(3, '0')}`,
        level: "T1",
        status: "VERIFIED",
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    createdAt: "2025-06-23T10:00:00Z",
    updatedAt: "2025-06-23T10:00:00Z"
  };
};

// Get regulator for jurisdiction and domain
const getRegulatorForJurisdiction = (jurisdiction, domain) => {
  const regulators = {
    'United States': {
      'RegTech': 'Federal Reserve',
      'Payments': 'FinCEN',
      'Crypto/Blockchain': 'SEC',
      'Digital Banking': 'OCC',
      'Lending': 'CFPB',
      'Insurance': 'NAIC',
      'WealthTech': 'FINRA'
    },
    'Canada': {
      'RegTech': 'OSFI',
      'Payments': 'FINTRAC',
      'Crypto/Blockchain': 'CSA',
      'Digital Banking': 'OSFI',
      'Lending': 'FCAC',
      'Insurance': 'OSFI',
      'WealthTech': 'IIROC'
    },
    'United Kingdom': {
      'RegTech': 'FCA',
      'Payments': 'FCA',
      'Crypto/Blockchain': 'FCA',
      'Digital Banking': 'PRA',
      'Lending': 'FCA',
      'Insurance': 'PRA',
      'WealthTech': 'FCA'
    },
    'Germany': {
      'RegTech': 'BaFin',
      'Payments': 'BaFin',
      'Crypto/Blockchain': 'BaFin',
      'Digital Banking': 'BaFin',
      'Lending': 'BaFin',
      'Insurance': 'BaFin',
      'WealthTech': 'BaFin'
    },
    'Singapore': {
      'RegTech': 'MAS',
      'Payments': 'MAS',
      'Crypto/Blockchain': 'MAS',
      'Digital Banking': 'MAS',
      'Lending': 'MAS',
      'Insurance': 'MAS',
      'WealthTech': 'MAS'
    },
    'United Arab Emirates': {
      'RegTech': 'ADGM',
      'Payments': 'ADGM',
      'Crypto/Blockchain': 'ADGM',
      'Digital Banking': 'Central Bank',
      'Lending': 'Central Bank',
      'Insurance': 'IA',
      'WealthTech': 'ADGM'
    }
  };
  
  return regulators[jurisdiction]?.[domain] || 'Financial Regulator';
};

// Generate specialized rules
const generateSpecializedRules = () => {
  const jurisdictions = [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'Singapore', 'United Arab Emirates',
    'Australia', 'Japan', 'Switzerland', 'Hong Kong', 'France', 'Netherlands', 
    'Sweden', 'South Korea', 'Brazil', 'India'
  ];
  
  const domains = ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking', 'Lending', 'Insurance', 'WealthTech'];
  
  const specializedRules = [];
  let ruleId = 225; // Start after existing rules
  
  jurisdictions.forEach(jurisdiction => {
    domains.forEach(domain => {
      // Add 3 specialized rules per domain per jurisdiction
      const templates = specializedRuleTemplates[domain];
      if (templates) {
        Object.keys(templates).forEach((templateType, index) => {
          const templateFunction = templates[templateType];
          const code = templateFunction(jurisdiction);
          const name = `${getRegulatorForJurisdiction(jurisdiction, domain)} ${domain} ${templateType.replace(/_/g, ' ')} - DSL Rule`;
          const description = `Domain Specific Language rule for ${getRegulatorForJurisdiction(jurisdiction, domain)} ${domain} ${templateType.replace(/_/g, ' ')} in ${jurisdiction}`;
          
          specializedRules.push(createSpecializedDSLRule(
            ruleId++,
            name,
            description,
            code,
            jurisdiction,
            domain
          ));
        });
      }
    });
  });
  
  return specializedRules;
};

// Generate additional specialized rules
const additionalSpecializedRules = generateSpecializedRules();

// Combine existing and specialized rules
const allRules = [...existingRules, ...additionalSpecializedRules];

console.log(`Generated ${additionalSpecializedRules.length} specialized rules`);
console.log(`Total rules: ${allRules.length}`);

// Save to file
const outputPath = path.join(__dirname, 'expanded-dsl-rules.json');
fs.writeFileSync(outputPath, JSON.stringify(allRules, null, 2));

console.log(`Expanded DSL rules saved to: ${outputPath}`);

// Generate statistics
const stats = {
  totalRules: allRules.length,
  jurisdictions: {},
  domains: {},
  jurisdictionDomainPairs: {}
};

allRules.forEach(rule => {
  const jurisdiction = rule.knowledgeObject.jurisdiction;
  const domain = rule.knowledgeObject.category;
  
  // Count by jurisdiction
  stats.jurisdictions[jurisdiction] = (stats.jurisdictions[jurisdiction] || 0) + 1;
  
  // Count by domain
  stats.domains[domain] = (stats.domains[domain] || 0) + 1;
  
  // Count by jurisdiction-domain pairs
  const pair = `${jurisdiction} - ${domain}`;
  stats.jurisdictionDomainPairs[pair] = (stats.jurisdictionDomainPairs[pair] || 0) + 1;
});

console.log('\n=== Expanded Statistics ===');
console.log(`Total Rules: ${stats.totalRules}`);
console.log('\nBy Jurisdiction:');
Object.entries(stats.jurisdictions).forEach(([jurisdiction, count]) => {
  console.log(`  ${jurisdiction}: ${count} rules`);
});

console.log('\nBy Domain:');
Object.entries(stats.domains).forEach(([domain, count]) => {
  console.log(`  ${domain}: ${count} rules`);
});

module.exports = { allRules, stats };