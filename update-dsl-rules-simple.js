const fs = require('fs');

// Generate DSL rules in the correct format for the API
function generateDSLRuleForAPI(template) {
  const jurisdictionCode = template.jurisdiction === 'United States' ? 'US' : 
                         template.jurisdiction === 'Canada' ? 'CA' :
                         template.jurisdiction === 'United Kingdom' ? 'UK' :
                         template.jurisdiction === 'Germany' ? 'DE' :
                         template.jurisdiction === 'Singapore' ? 'SG' :
                         template.jurisdiction === 'United Arab Emirates' ? 'AE' :
                         template.jurisdiction === 'Australia' ? 'AU' :
                         template.jurisdiction === 'Japan' ? 'JP' :
                         template.jurisdiction === 'Switzerland' ? 'CH' :
                         template.jurisdiction === 'Hong Kong' ? 'HK' :
                         template.jurisdiction === 'France' ? 'FR' :
                         template.jurisdiction === 'Netherlands' ? 'NL' :
                         template.jurisdiction === 'Sweden' ? 'SE' :
                         template.jurisdiction === 'South Korea' ? 'KR' :
                         template.jurisdiction === 'Brazil' ? 'BR' :
                         template.jurisdiction === 'India' ? 'IN' : 'XX';

  const koId = `KO-${template.jurisdiction.replace(/\s+/g, '_').toUpperCase()}_${template.category.replace(/[^a-zA-Z0-9]/g, '_')}_v1`;
  
  return `  {
    id: "${template.id}",
    name: "${template.name}",
    description: "${template.description}",
    code: \`${template.codeTemplate}\`,
    language: "DSL",
    version: "1.0",
    status: "ACTIVE",
    compiledAt: "2025-06-23T10:00:00Z",
    knowledgeObjectId: "${koId}",
    knowledgeObject: {
      id: "${koId}",
      name: "${template.publisher} ${template.category} Regulations",
      jurisdiction: "${template.jurisdiction}",
      category: "${template.category}",
      type: "Regulation",
      source: "${template.publisher}",
      version: "2025.1",
      status: "validated",
      createdAt: "2025-06-23",
      updatedAt: "2025-06-23T10:00:00Z"
    },
    ruleVersions: [
      {
        id: "${template.id}-v1",
        version: "1.0",
        code: "Initial version",
        status: "ACTIVE",
        isActive: true
      }
    ],
    decisionBundles: [
      {
        id: "bundle-${template.id.slice(4)}",
        name: "${template.publisher} ${template.category} Regulations Bundle",
        status: "ACTIVE",
        confidence: 0.95,
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    certifications: [
      {
        id: "cert-${template.id.slice(4)}",
        level: "T1",
        status: "VERIFIED",
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    createdAt: "2025-06-23T10:00:00Z",
    updatedAt: "2025-06-23T10:00:00Z"
  },`;
}

// Generate all DSL rules
function generateAllDSLRules() {
  const rules = [];
  let ruleCounter = 16; // Start from 16 since we have 15 existing rules

  // Main jurisdictions
  const jurisdictions = {
    'United States': {
      code: 'US',
      domains: {
        'RegTech': {
          regulators: ['Federal Reserve', 'FinCEN', 'SEC', 'OCC', 'CFTC', 'FTC', 'NCUA', 'FHFA', 'DOL'],
          categories: ['RegTech', 'AML/CFT', 'Data Privacy', 'Markets', 'Credit Unions', 'Banking', 'Capital Markets', 'Pension Funds']
        },
        'Payments': {
          regulators: ['FinCEN', 'Federal Reserve', 'OCC'],
          categories: ['Payments', 'Payment Systems', 'Money Services']
        },
        'Crypto': {
          regulators: ['SEC', 'CFTC', 'FinCEN'],
          categories: ['Crypto/Blockchain', 'Crypto Exchanges', 'Digital Assets']
        },
        'Digital Banking': {
          regulators: ['OCC', 'Federal Reserve', 'FDIC'],
          categories: ['Digital Banking', 'Neobanks', 'Fintech Lending']
        },
        'Lending': {
          regulators: ['CFPB', 'OCC', 'Federal Reserve', 'FHFA'],
          categories: ['Lending', 'Mortgage', 'Consumer Lending', 'Commercial Lending']
        },
        'Insurance': {
          regulators: ['NAIC', 'State Insurance Departments'],
          categories: ['Insurance', 'Life Insurance', 'Property Insurance', 'Health Insurance']
        },
        'WealthTech': {
          regulators: ['FINRA', 'SEC', 'DOL'],
          categories: ['WealthTech', 'Investment Advisory', 'Retirement Planning', 'Asset Management']
        }
      }
    },
    'Canada': {
      code: 'CA',
      domains: {
        'RegTech': {
          regulators: ['OSFI', 'FINTRAC', 'CSA', 'Bank of Canada'],
          categories: ['RegTech', 'AML/CFT', 'Banking', 'Securities']
        },
        'Payments': {
          regulators: ['FINTRAC', 'Bank of Canada'],
          categories: ['Payments', 'Payment Systems']
        },
        'Crypto': {
          regulators: ['CSA', 'FINTRAC'],
          categories: ['Crypto/Blockchain', 'Digital Assets']
        },
        'Digital Banking': {
          regulators: ['CDIC', 'OSFI'],
          categories: ['Digital Banking', 'Fintech']
        },
        'Lending': {
          regulators: ['FCAC', 'OSFI'],
          categories: ['Lending', 'Consumer Lending']
        },
        'Insurance': {
          regulators: ['OSFI', 'AMF'],
          categories: ['Insurance', 'Life Insurance']
        },
        'WealthTech': {
          regulators: ['IIROC', 'CSA'],
          categories: ['WealthTech', 'Investment Management']
        }
      }
    },
    'United Kingdom': {
      code: 'UK',
      domains: {
        'RegTech': {
          regulators: ['FCA', 'PRA', 'Bank of England'],
          categories: ['RegTech', 'AML/CFT', 'Banking', 'Prudential Regulation']
        },
        'Payments': {
          regulators: ['FCA', 'Bank of England'],
          categories: ['Payments', 'Payment Systems', 'E-Money']
        },
        'Crypto': {
          regulators: ['FCA'],
          categories: ['Crypto/Blockchain', 'Digital Assets']
        },
        'Digital Banking': {
          regulators: ['FCA', 'PRA'],
          categories: ['Digital Banking', 'Challenger Banks']
        },
        'Lending': {
          regulators: ['FCA', 'Bank of England'],
          categories: ['Lending', 'Consumer Lending', 'Mortgage Lending']
        },
        'Insurance': {
          regulators: ['PRA', 'FCA'],
          categories: ['Insurance', 'General Insurance', 'Life Insurance']
        },
        'WealthTech': {
          regulators: ['FCA'],
          categories: ['WealthTech', 'Investment Management', 'Financial Advice']
        }
      }
    },
    'Germany': {
      code: 'DE',
      domains: {
        'RegTech': {
          regulators: ['BaFin', 'Bundesbank'],
          categories: ['RegTech', 'AML/CFT', 'Banking', 'Securities']
        },
        'Payments': {
          regulators: ['BaFin', 'Bundesbank'],
          categories: ['Payments', 'Payment Services']
        },
        'Crypto': {
          regulators: ['BaFin'],
          categories: ['Crypto/Blockchain', 'Digital Assets']
        },
        'Digital Banking': {
          regulators: ['BaFin'],
          categories: ['Digital Banking', 'Fintech']
        },
        'Lending': {
          regulators: ['BaFin'],
          categories: ['Lending', 'Consumer Lending']
        },
        'Insurance': {
          regulators: ['BaFin'],
          categories: ['Insurance', 'Insurance Supervision']
        },
        'WealthTech': {
          regulators: ['BaFin'],
          categories: ['WealthTech', 'Investment Management']
        }
      }
    },
    'Singapore': {
      code: 'SG',
      domains: {
        'RegTech': {
          regulators: ['MAS', 'SGX'],
          categories: ['RegTech', 'AML/CFT', 'Banking', 'Capital Markets']
        },
        'Payments': {
          regulators: ['MAS'],
          categories: ['Payments', 'Payment Services']
        },
        'Crypto': {
          regulators: ['MAS'],
          categories: ['Crypto/Blockchain', 'Digital Assets']
        },
        'Digital Banking': {
          regulators: ['MAS'],
          categories: ['Digital Banking', 'Digital Bank Licenses']
        },
        'Lending': {
          regulators: ['MAS'],
          categories: ['Lending', 'Moneylending']
        },
        'Insurance': {
          regulators: ['MAS'],
          categories: ['Insurance', 'Insurance Regulation']
        },
        'WealthTech': {
          regulators: ['MAS'],
          categories: ['WealthTech', 'Fund Management']
        }
      }
    },
    'United Arab Emirates': {
      code: 'AE',
      domains: {
        'RegTech': {
          regulators: ['CBUAE', 'ADGM', 'DFSA'],
          categories: ['RegTech', 'AML/CFT', 'Banking', 'Financial Services']
        },
        'Payments': {
          regulators: ['CBUAE'],
          categories: ['Payments', 'Payment Services']
        },
        'Crypto': {
          regulators: ['ADGM', 'DFSA', 'VARA'],
          categories: ['Crypto/Blockchain', 'Digital Assets', 'Virtual Assets']
        },
        'Digital Banking': {
          regulators: ['CBUAE', 'ADGM', 'DFSA'],
          categories: ['Digital Banking', 'Digital Banks']
        },
        'Lending': {
          regulators: ['CBUAE'],
          categories: ['Lending', 'Consumer Lending']
        },
        'Insurance': {
          regulators: ['IA', 'ADGM', 'DFSA'],
          categories: ['Insurance', 'Insurance Regulation']
        },
        'WealthTech': {
          regulators: ['ADGM', 'DFSA'],
          categories: ['WealthTech', 'Asset Management', 'Wealth Management']
        }
      }
    }
  };

  const additionalJurisdictions = {
    'Australia': {
      code: 'AU',
      domains: {
        'RegTech': {
          regulators: ['ASIC', 'APRA', 'RBA'],
          categories: ['RegTech', 'AML/CFT', 'Banking', 'Securities']
        },
        'Payments': {
          regulators: ['RBA', 'ASIC'],
          categories: ['Payments', 'Payment Systems']
        },
        'Crypto': {
          regulators: ['ASIC'],
          categories: ['Crypto/Blockchain', 'Digital Assets']
        }
      }
    },
    'Japan': {
      code: 'JP',
      domains: {
        'RegTech': {
          regulators: ['FSA', 'BOJ'],
          categories: ['RegTech', 'AML/CFT', 'Banking', 'Securities']
        },
        'Payments': {
          regulators: ['BOJ', 'FSA'],
          categories: ['Payments', 'Payment Services']
        },
        'Crypto': {
          regulators: ['FSA'],
          categories: ['Crypto/Blockchain', 'Digital Assets']
        }
      }
    },
    'Switzerland': {
      code: 'CH',
      domains: {
        'RegTech': {
          regulators: ['FINMA', 'SNB'],
          categories: ['RegTech', 'AML/CFT', 'Banking', 'Securities']
        },
        'Payments': {
          regulators: ['SNB', 'FINMA'],
          categories: ['Payments', 'Payment Services']
        },
        'Crypto': {
          regulators: ['FINMA'],
          categories: ['Crypto/Blockchain', 'Digital Assets']
        }
      }
    },
    'Hong Kong': {
      code: 'HK',
      domains: {
        'RegTech': {
          regulators: ['HKMA', 'SFC'],
          categories: ['RegTech', 'AML/CFT', 'Banking', 'Securities']
        },
        'Payments': {
          regulators: ['HKMA'],
          categories: ['Payments', 'Payment Services']
        },
        'Crypto': {
          regulators: ['SFC'],
          categories: ['Crypto/Blockchain', 'Digital Assets']
        }
      }
    },
    'France': {
      code: 'FR',
      domains: {
        'RegTech': {
          regulators: ['ACPR', 'AMF'],
          categories: ['RegTech', 'AML/CFT', 'Banking', 'Securities']
        },
        'Payments': {
          regulators: ['ACPR'],
          categories: ['Payments', 'Payment Services']
        },
        'Crypto': {
          regulators: ['AMF'],
          categories: ['Crypto/Blockchain', 'Digital Assets']
        }
      }
    },
    'Netherlands': {
      code: 'NL',
      domains: {
        'RegTech': {
          regulators: ['DNB', 'AFM'],
          categories: ['RegTech', 'AML/CFT', 'Banking', 'Securities']
        },
        'Payments': {
          regulators: ['DNB'],
          categories: ['Payments', 'Payment Services']
        },
        'Crypto': {
          regulators: ['DNB', 'AFM'],
          categories: ['Crypto/Blockchain', 'Digital Assets']
        }
      }
    },
    'Sweden': {
      code: 'SE',
      domains: {
        'RegTech': {
          regulators: ['FI', 'Riksbank'],
          categories: ['RegTech', 'AML/CFT', 'Banking', 'Securities']
        },
        'Payments': {
          regulators: ['Riksbank', 'FI'],
          categories: ['Payments', 'Payment Services']
        },
        'Crypto': {
          regulators: ['FI'],
          categories: ['Crypto/Blockchain', 'Digital Assets']
        }
      }
    },
    'South Korea': {
      code: 'KR',
      domains: {
        'RegTech': {
          regulators: ['FSC', 'FSS', 'BOK'],
          categories: ['RegTech', 'AML/CFT', 'Banking', 'Securities']
        },
        'Payments': {
          regulators: ['BOK', 'FSC'],
          categories: ['Payments', 'Payment Services']
        },
        'Crypto': {
          regulators: ['FSC'],
          categories: ['Crypto/Blockchain', 'Digital Assets']
        }
      }
    },
    'Brazil': {
      code: 'BR',
      domains: {
        'RegTech': {
          regulators: ['BCB', 'CVM', 'Susep'],
          categories: ['RegTech', 'AML/CFT', 'Banking', 'Securities']
        },
        'Payments': {
          regulators: ['BCB'],
          categories: ['Payments', 'Payment Systems']
        },
        'Crypto': {
          regulators: ['BCB', 'CVM'],
          categories: ['Crypto/Blockchain', 'Digital Assets']
        }
      }
    },
    'India': {
      code: 'IN',
      domains: {
        'RegTech': {
          regulators: ['RBI', 'SEBI', 'IRDAI'],
          categories: ['RegTech', 'AML/CFT', 'Banking', 'Securities']
        },
        'Payments': {
          regulators: ['RBI', 'NPCI'],
          categories: ['Payments', 'Payment Systems']
        },
        'Crypto': {
          regulators: ['RBI', 'SEBI'],
          categories: ['Crypto/Blockchain', 'Digital Assets']
        }
      }
    }
  };

  // Main jurisdictions
  Object.entries(jurisdictions).forEach(([jurisdiction, config]) => {
    Object.entries(config.domains).forEach(([domain, domainConfig]) => {
      domainConfig.categories.forEach((category) => {
        domainConfig.regulators.forEach((regulator) => {
          const template = {
            id: `dsl-${String(ruleCounter).padStart(3, '0')}`,
            name: `${regulator} ${category} Regulations - DSL Rule`,
            description: `Domain Specific Language rule for ${regulator} ${category} Regulations in ${jurisdiction}`,
            jurisdiction,
            domain,
            category,
            publisher: regulator,
            codeTemplate: generateCodeTemplate(jurisdiction, domain, category, regulator)
          };
          rules.push(template);
          ruleCounter++;
        });
      });
    });
  });

  // Additional jurisdictions
  Object.entries(additionalJurisdictions).forEach(([jurisdiction, config]) => {
    Object.entries(config.domains).forEach(([domain, domainConfig]) => {
      domainConfig.categories.forEach((category) => {
        domainConfig.regulators.forEach((regulator) => {
          const template = {
            id: `dsl-${String(ruleCounter).padStart(3, '0')}`,
            name: `${regulator} ${category} Regulations - DSL Rule`,
            description: `Domain Specific Language rule for ${regulator} ${category} Regulations in ${jurisdiction}`,
            jurisdiction,
            domain,
            category,
            publisher: regulator,
            codeTemplate: generateCodeTemplate(jurisdiction, domain, category, regulator)
          };
          rules.push(template);
          ruleCounter++;
        });
      });
    });
  });

  return rules;
}

function generateCodeTemplate(jurisdiction, domain, category, regulator) {
  const jurisdictions = {
    'United States': { code: 'US' },
    'Canada': { code: 'CA' },
    'United Kingdom': { code: 'UK' },
    'Germany': { code: 'DE' },
    'Singapore': { code: 'SG' },
    'United Arab Emirates': { code: 'AE' },
    'Australia': { code: 'AU' },
    'Japan': { code: 'JP' },
    'Switzerland': { code: 'CH' },
    'Hong Kong': { code: 'HK' },
    'France': { code: 'FR' },
    'Netherlands': { code: 'NL' },
    'Sweden': { code: 'SE' },
    'South Korea': { code: 'KR' },
    'Brazil': { code: 'BR' },
    'India': { code: 'IN' }
  };
  
  const jurisdictionCode = jurisdictions[jurisdiction]?.code || jurisdiction.slice(0, 2).toUpperCase();
  const domainLower = domain.toLowerCase();
  
  const baseTemplate = `@def-compliance-threshold = ${getComplianceThreshold(domain)}
@def-reporting-deadline = "${getReportingDeadline(domain)}"

RULE "${domain}_${category}_${jurisdiction}":
  WHEN entity.is_${domainLower}_provider == true
    AND entity.${jurisdictionCode.toLowerCase()}_compliance_status != "COMPLIANT"
  THEN
    REQUIRE entity.achieve_compliance(
      framework: "${regulator} ${category} Regulations",
      deadline: @def-reporting-deadline
    )
    NOTIFY ${regulator.toLowerCase().replace(/\\s+/g, '_')}_supervisor(
      entity: entity.id,
      issue: "Non-compliance with ${regulator} ${category} Regulations",
      severity: "${getSeverity(domain)}"
    )`;

  return baseTemplate;
}

function getComplianceThreshold(domain) {
  switch (domain.toLowerCase()) {
    case 'payments': return '50000 USD';
    case 'crypto': return '25000 USD';
    case 'digital banking': return '5000000 USD';
    case 'lending': return '100000 USD';
    case 'insurance': return '2000000 USD';
    case 'wealthtech': return '100000 USD';
    default: return '10000 USD';
  }
}

function getReportingDeadline(domain) {
  switch (domain.toLowerCase()) {
    case 'payments': return 'T+1';
    case 'crypto': return 'T+2';
    case 'digital banking': return 'T+3';
    case 'lending': return 'T+1';
    case 'insurance': return 'T+5';
    case 'wealthtech': return 'T+2';
    default: return 'T+1';
  }
}

function getSeverity(domain) {
  switch (domain.toLowerCase()) {
    case 'payments': return 'HIGH';
    case 'crypto': return 'HIGH';
    case 'digital banking': return 'CRITICAL';
    case 'lending': return 'HIGH';
    case 'insurance': return 'HIGH';
    case 'wealthtech': return 'MEDIUM';
    default: return 'MEDIUM';
  }
}

// Generate all rules
const allRules = generateAllDSLRules();
console.log(`Generated ${allRules.length} new DSL rules`);

// Create the complete rules array
const completeRules = allRules.map(rule => generateDSLRuleForAPI(rule)).join('\n\n');

// Read the existing API file
const apiFilePath = '/home/z/my-project/app/api/dsl-rules/route.ts';
const apiContent = fs.readFileSync(apiFilePath, 'utf8');

// Find the position to insert new rules (before the closing bracket of the array)
const arrayEndIndex = apiContent.indexOf('  }\n]');
if (arrayEndIndex === -1) {
  console.error('Could not find the end of comprehensiveDSLRules array');
  process.exit(1);
}

// Insert new rules before the closing bracket
const newContent = apiContent.slice(0, arrayEndIndex) + ',\n\n' + completeRules + apiContent.slice(arrayEndIndex);

// Write back to file
fs.writeFileSync(apiFilePath, newContent, 'utf8');

console.log('Successfully updated DSL rules API file');
console.log(`Total DSL rules: ${15 + allRules.length}`);

// Count rules by jurisdiction
const jurisdictionCounts = {};
allRules.forEach(rule => {
  jurisdictionCounts[rule.jurisdiction] = (jurisdictionCounts[rule.jurisdiction] || 0) + 1;
});

console.log('\\nRules by jurisdiction:');
Object.entries(jurisdictionCounts).forEach(([jurisdiction, count]) => {
  console.log(`${jurisdiction}: ${count} rules`);
});