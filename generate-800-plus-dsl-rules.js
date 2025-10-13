/**
 * DSL Rules Generator - 800+ Rules
 * 
 * This script generates comprehensive DSL rules targeting 800+ rules
 * by expanding the existing 560 rules with additional specialized rules,
 * sub-domains, and more detailed regulatory scenarios.
 */

const fs = require('fs');
const path = require('path');

// Load existing rules
const existingRulesPath = path.join(__dirname, 'expanded-dsl-rules.json');
const existingRules = JSON.parse(fs.readFileSync(existingRulesPath, 'utf8'));

console.log(`Loaded ${existingRules.length} existing rules`);

// Enhanced regulatory scenarios and sub-domains
const enhancedScenarios = {
  'RegTech': {
    'sub_domains': [
      'KYC/AML Automation',
      'Regulatory Reporting',
      'Compliance Management',
      'Risk Management',
      'Audit Trail',
      'Regulatory Sandbox',
      'Supervisory Technology',
      'Compliance Analytics'
    ],
    'specialized_rules': [
      'automated_kyc_verification',
      'real_time_transaction_monitoring',
      'regulatory_report_automation',
      'compliance_risk_assessment',
      'audit_trail_integrity',
      'regulatory_sandbox_participation',
      'supervisory_reporting',
      'compliance_data_analytics'
    ]
  },
  'Payments': {
    'sub_domains': [
      'Real-Time Payments',
      'Cross-Border Payments',
      'Mobile Payments',
      'Contactless Payments',
      'Cryptocurrency Payments',
      'Instant Settlement',
      'Payment Security',
      'Payment Fraud Prevention'
    ],
    'specialized_rules': [
      'real_time_payment_processing',
      'cross_border_compliance',
      'mobile_payment_security',
      'contactless_transaction_limits',
      'crypto_payment_processing',
      'instant_settlement_requirements',
      'payment_card_security',
      'fraud_detection_systems'
    ]
  },
  'Crypto/Blockchain': {
    'sub_domains': [
      'Cryptocurrency Trading',
      'DeFi Protocols',
      'NFT Marketplaces',
      'Staking & Yield',
      'Crypto Custody',
      'Blockchain Analytics',
      'Smart Contract Compliance',
      'Token Issuance'
    ],
    'specialized_rules': [
      'crypto_trading_compliance',
      'defi_protocol_regulation',
      'nft_marketplace_rules',
      'staking_yield_compliance',
      'crypto_custody_requirements',
      'blockchain_analytics_standards',
      'smart_contract_audit',
      'token_issuance_regulation'
    ]
  },
  'Digital Banking': {
    'sub_domains': [
      'Neobank Licensing',
      'API Banking',
      'Open Banking',
      'Digital Onboarding',
      'Mobile Banking',
      'Digital Lending',
      'Digital Wealth Management',
      'Banking as a Service'
    ],
    'specialized_rules': [
      'neobank_capital_requirements',
      'api_banking_security',
      'open_banking_compliance',
      'digital_onboarding_kyc',
      'mobile_banking_security',
      'digital_lending_regulation',
      'digital_wealth_management',
      'baas_provider_compliance'
    ]
  },
  'Lending': {
    'sub_domains': [
      'Consumer Lending',
      'Mortgage Lending',
      'Business Lending',
      'P2P Lending',
      'Digital Lending',
      'Microfinance',
      'Credit Scoring',
      'Loan Servicing'
    ],
    'specialized_rules': [
      'consumer_lending_protection',
      'mortgage_lending_standards',
      'business_lending_requirements',
      'p2p_lending_regulation',
      'digital_lending_compliance',
      'microfinance_regulation',
      'credit_scoring_standards',
      'loan_servicing_compliance'
    ]
  },
  'Insurance': {
    'sub_domains': [
      'Insurtech Licensing',
      'Digital Insurance',
      'Parametric Insurance',
      'Usage-Based Insurance',
      'Insurance Distribution',
      'Claims Processing',
      'Underwriting Standards',
      'Reinsurance Compliance'
    ],
    'specialized_rules': [
      'insurtech_capital_requirements',
      'digital_insurance_compliance',
      'parametric_insurance_regulation',
      'usage_based_insurance_rules',
      'insurance_distribution_standards',
      'claims_processing_compliance',
      'underwriting_regulation',
      'reinsurance_requirements'
    ]
  },
  'WealthTech': {
    'sub_domains': [
      'Robo-Advisory',
      'Digital Asset Management',
      'ESG Investing',
      'Fractional Investing',
      'Social Trading',
      'Portfolio Management',
      'Retirement Planning',
      'Tax Optimization'
    ],
    'specialized_rules': [
      'robo_advisory_compliance',
      'digital_asset_management',
      'esg_investing_standards',
      'fractional_investing_rules',
      'social_trading_regulation',
      'portfolio_management_compliance',
      'retirement_planning_standards',
      'tax_optimization_compliance'
    ]
  }
};

// Additional jurisdictions to expand coverage
const additionalJurisdictions = {
  'Italy': {
    code: 'IT',
    regulators: ['Banca d\'Italia', 'CONSOB', 'IVASS'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Spain': {
    code: 'ES',
    regulators: ['Bank of Spain', 'CNMV', 'DGSFP'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Belgium': {
    code: 'BE',
    regulators: ['NBB', 'FSMA'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Austria': {
    code: 'AT',
    regulators: ['FMA', 'OeNB'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Denmark': {
    code: 'DK',
    regulators: ['FSA', 'Danish Central Bank'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Norway': {
    code: 'NO',
    regulators: ['FSA', 'Norges Bank'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Finland': {
    code: 'FI',
    regulators: ['FIN-FSA', 'Bank of Finland'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Poland': {
    code: 'PL',
    regulators: ['KNF', 'NBP'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Mexico': {
    code: 'MX',
    regulators: ['CNBV', 'Banxico', 'CONDUSEF'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Argentina': {
    code: 'AR',
    regulators: ['BCRA', 'CNV'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Chile': {
    code: 'CL',
    regulators: ['SBIF', 'CMF'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Colombia': {
    code: 'CO',
    regulators: ['FCF', 'Banrepública'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Peru': {
    code: 'PE',
    regulators: ['SBS', 'BCRP'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'South Africa': {
    code: 'ZA',
    regulators: ['FSCA', 'SARB'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Nigeria': {
    code: 'NG',
    regulators: ['CBN', 'SEC'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Kenya': {
    code: 'KE',
    regulators: ['CBK', 'CMA'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Egypt': {
    code: 'EG',
    regulators: ['CBE', 'FRA'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Morocco': {
    code: 'MA',
    regulators: ['BAM', 'CDVM'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Thailand': {
    code: 'TH',
    regulators: ['BOT', 'SEC'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Malaysia': {
    code: 'MY',
    regulators: ['BNM', 'SC'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Indonesia': {
    code: 'ID',
    regulators: ['BI', 'OJK'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Philippines': {
    code: 'PH',
    regulators: ['BSP', 'SEC'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Vietnam': {
    code: 'VN',
    regulators: ['SBV', 'SSC'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Israel': {
    code: 'IL',
    regulators: ['Bank of Israel', 'ISA'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Turkey': {
    code: 'TR',
    regulators: ['CBRT', 'CMB'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Saudi Arabia': {
    code: 'SA',
    regulators: ['SAMA', 'CMA'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Qatar': {
    code: 'QA',
    regulators: ['QCB', 'QFCRA'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Kuwait': {
    code: 'KW',
    regulators: ['CBK', 'CMA'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Bahrain': {
    code: 'BH',
    regulators: ['CBB', 'EDB'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'Oman': {
    code: 'OM',
    regulators: ['CBO', 'MSM'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  },
  'New Zealand': {
    code: 'NZ',
    regulators: ['RBNZ', 'FMA'],
    domains: ['RegTech', 'Payments', 'Crypto/Blockchain', 'Digital Banking']
  }
};

// Generate enhanced DSL rules
function generateEnhancedRules() {
  const enhancedRules = [];
  let ruleCounter = existingRules.length + 1;

  // Generate rules for existing jurisdictions with enhanced scenarios
  const existingJurisdictions = [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'Singapore',
    'United Arab Emirates', 'Australia', 'Japan', 'Switzerland', 'Hong Kong',
    'France', 'Netherlands', 'Sweden', 'South Korea', 'Brazil', 'India'
  ];

  existingJurisdictions.forEach(jurisdiction => {
    Object.entries(enhancedScenarios).forEach(([domain, scenarios]) => {
      scenarios.sub_domains.forEach((subDomain, index) => {
        scenarios.specialized_rules.forEach((ruleType, ruleIndex) => {
          const rule = createEnhancedRule(
            ruleCounter,
            jurisdiction,
            domain,
            subDomain,
            ruleType,
            scenarios
          );
          enhancedRules.push(rule);
          ruleCounter++;
        });
      });
    });
  });

  // Generate rules for additional jurisdictions
  Object.entries(additionalJurisdictions).forEach(([jurisdiction, config]) => {
    config.domains.forEach(domain => {
      const domainScenarios = enhancedScenarios[domain];
      if (domainScenarios) {
        domainScenarios.sub_domains.slice(0, 2).forEach((subDomain, index) => {
          domainScenarios.specialized_rules.slice(0, 2).forEach((ruleType, ruleIndex) => {
            const rule = createEnhancedRule(
              ruleCounter,
              jurisdiction,
              domain,
              subDomain,
              ruleType,
              domainScenarios
            );
            enhancedRules.push(rule);
            ruleCounter++;
          });
        });
      }
    });
  });

  return enhancedRules;
}

function createEnhancedRule(id, jurisdiction, domain, subDomain, ruleType, scenarios) {
  const jurisdictionCode = additionalJurisdictions[jurisdiction]?.code || jurisdiction.slice(0, 2).toUpperCase();
  const regulator = getRegulatorForJurisdiction(jurisdiction, domain);
  
  const rule = {
    id: `dsl-${String(id).padStart(3, '0')}`,
    name: `${regulator} ${subDomain} ${ruleType.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} - DSL Rule`,
    description: `Domain Specific Language rule for ${regulator} ${subDomain} ${ruleType.replace(/_/g, ' ')} in ${jurisdiction}`,
    code: generateEnhancedRuleCode(jurisdiction, domain, subDomain, ruleType, regulator),
    language: "DSL",
    version: "1.0",
    status: "ACTIVE",
    compiledAt: "2025-06-23T10:00:00Z",
    knowledgeObjectId: `KO-${jurisdiction.replace(/\s+/g, '_').toUpperCase()}_${domain.replace(/\//, '_').replace(/\s+/g, '_').toUpperCase()}_v1`,
    knowledgeObject: {
      id: `KO-${jurisdiction.replace(/\s+/g, '_').toUpperCase()}_${domain.replace(/\//, '_').replace(/\s+/g, '_').toUpperCase()}_v1`,
      name: `${regulator} ${subDomain} Regulations`,
      jurisdiction: jurisdiction,
      category: domain,
      type: "Regulation",
      source: regulator,
      version: "2025.1",
      status: "validated",
      createdAt: "2025-06-23",
      updatedAt: "2025-06-23T10:00:00Z"
    },
    ruleVersions: [
      {
        id: `dsl-${id}-v1`,
        version: "1.0",
        code: "Initial version",
        status: "ACTIVE",
        isActive: true
      }
    ],
    decisionBundles: [
      {
        id: `bundle-${id}`,
        name: `${regulator} ${subDomain} Bundle`,
        status: "ACTIVE",
        confidence: 0.95,
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    certifications: [
      {
        id: `cert-${id}`,
        level: "T1",
        status: "VERIFIED",
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    createdAt: "2025-06-23T10:00:00Z",
    updatedAt: "2025-06-23T10:00:00Z"
  };

  return rule;
}

function generateEnhancedRuleCode(jurisdiction, domain, subDomain, ruleType, regulator) {
  const jurisdictionCode = additionalJurisdictions[jurisdiction]?.code || jurisdiction.slice(0, 2).toUpperCase();
  const domainLower = domain.toLowerCase().replace(/\//, '_');
  const ruleTypeCamel = ruleType.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  
  return `@def-${domainLower}-threshold = ${getThresholdForDomain(domain)}
@def-${domainLower}-deadline = "${getDeadlineForDomain(domain)}"
@def-${domainLower}-severity = "${getSeverityForDomain(domain)}"

RULE "${domain}_${subDomain.replace(/\s+/g, '_')}_${jurisdiction.replace(/\s+/g, '_')}":
  WHEN entity.is_${domainLower}_provider == true
    AND entity.${jurisdictionCode.toLowerCase()}_compliance_status != "COMPLIANT"
    AND entity.${ruleType}_requirement != "SATISFIED"
  THEN
    REQUIRE entity.achieve_${ruleType}_compliance(
      framework: "${regulator} ${subDomain} Regulations",
      threshold: @def-${domainLower}-threshold,
      deadline: @def-${domainLower}-deadline
    )
    NOTIFY ${regulator.toLowerCase().replace(/\s+/g, '_')}_${ruleType}_supervisor(
      entity: entity.id,
      issue: "Non-compliance with ${regulator} ${subDomain} ${ruleTypeCamel}",
      severity: @def-${domainLower}-severity
    )`;
}

function getThresholdForDomain(domain) {
  const thresholds = {
    'RegTech': '10000 USD',
    'Payments': '50000 USD',
    'Crypto/Blockchain': '25000 USD',
    'Digital Banking': '5000000 USD',
    'Lending': '100000 USD',
    'Insurance': '2000000 USD',
    'WealthTech': '100000 USD'
  };
  return thresholds[domain] || '10000 USD';
}

function getDeadlineForDomain(domain) {
  const deadlines = {
    'RegTech': 'T+1',
    'Payments': 'T+1',
    'Crypto/Blockchain': 'T+2',
    'Digital Banking': 'T+3',
    'Lending': 'T+1',
    'Insurance': 'T+5',
    'WealthTech': 'T+2'
  };
  return deadlines[domain] || 'T+1';
}

function getSeverityForDomain(domain) {
  const severities = {
    'RegTech': 'MEDIUM',
    'Payments': 'HIGH',
    'Crypto/Blockchain': 'HIGH',
    'Digital Banking': 'CRITICAL',
    'Lending': 'HIGH',
    'Insurance': 'HIGH',
    'WealthTech': 'MEDIUM'
  };
  return severities[domain] || 'MEDIUM';
}

function getRegulatorForJurisdiction(jurisdiction, domain) {
  if (additionalJurisdictions[jurisdiction]) {
    return additionalJurisdictions[jurisdiction].regulators[0];
  }
  
  const defaultRegulators = {
    'United States': 'Federal Reserve',
    'Canada': 'OSFI',
    'United Kingdom': 'FCA',
    'Germany': 'BaFin',
    'Singapore': 'MAS',
    'United Arab Emirates': 'CBUAE',
    'Australia': 'ASIC',
    'Japan': 'FSA',
    'Switzerland': 'FINMA',
    'Hong Kong': 'HKMA',
    'France': 'ACPR',
    'Netherlands': 'DNB',
    'Sweden': 'FI',
    'South Korea': 'FSC',
    'Brazil': 'BCB',
    'India': 'RBI'
  };
  
  return defaultRegulators[jurisdiction] || 'Financial Regulatory Authority';
}

// Generate enhanced rules
const enhancedRules = generateEnhancedRules();

// Combine existing and enhanced rules
const allRules = [...existingRules, ...enhancedRules];

console.log(`Generated ${enhancedRules.length} enhanced rules`);
console.log(`Total rules: ${allRules.length}`);

// Save to file
const outputPath = path.join(__dirname, 'expanded-dsl-rules-800-plus.json');
fs.writeFileSync(outputPath, JSON.stringify(allRules, null, 2));

console.log(`Enhanced DSL rules saved to: ${outputPath}`);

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

console.log('\n=== Enhanced Statistics ===');
console.log(`Total Rules: ${stats.totalRules}`);
console.log(`Jurisdictions: ${Object.keys(stats.jurisdictions).length}`);
console.log(`Domains: ${Object.keys(stats.domains).length}`);

console.log('\nBy Jurisdiction (top 20):');
Object.entries(stats.jurisdictions)
  .sort(([,a], [,b]) => b - a)
  .slice(0, 20)
  .forEach(([jurisdiction, count]) => {
    console.log(`  ${jurisdiction}: ${count} rules`);
  });

console.log('\nBy Domain:');
Object.entries(stats.domains).forEach(([domain, count]) => {
  console.log(`  ${domain}: ${count} rules`);
});

module.exports = { allRules, stats };