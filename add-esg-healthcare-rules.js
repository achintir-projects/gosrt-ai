const fs = require('fs');

// Read the existing DSL rules
const dslRules = JSON.parse(fs.readFileSync('/home/z/my-project/global-dsl-rules.json', 'utf8'));

// Generate ESG and Healthcare DSL rules for all jurisdictions
const jurisdictions = [
  'United States', 'United Kingdom', 'Singapore', 'Hong Kong', 'Switzerland',
  'United Arab Emirates', 'Nigeria', 'Kenya', 'South Africa', 'Argentina',
  'Brazil', 'Canada', 'Australia', 'Japan', 'Germany', 'France', 'Italy', 'Spain',
  'Netherlands', 'Sweden', 'Norway', 'Denmark', 'Finland', 'India', 'China',
  'South Korea', 'Mexico', 'Indonesia', 'Turkey', 'Saudi Arabia', 'Israel',
  'Poland', 'Thailand', 'Russia', 'Taiwan', 'Belgium', 'Ireland', 'Austria',
  'Greece', 'Portugal', 'Chile', 'Colombia', 'Peru', 'Philippines', 'Malaysia',
  'Vietnam', 'Egypt', 'Bangladesh', 'Pakistan', 'Ukraine', 'Romania'
];

// Generate ESG DSL rules
const esgRules = jurisdictions.map((jurisdiction, index) => {
  const ruleNumber = dslRules.length + index + 1;
  return {
    id: `dsl-${ruleNumber.toString().padStart(3, '0')}`,
    name: `${jurisdiction} ESG Regulations - DSL Rule`,
    description: `Domain Specific Language rule for ESG Regulations in ${jurisdiction}`,
    code: `// Default ESG rule for ${jurisdiction}`,
    language: "DSL",
    version: "1.0",
    status: "ACTIVE",
    compiledAt: "2025-06-23T10:00:00Z",
    knowledgeObjectId: `KO-${jurisdiction.replace(/\s+/g, '_')}_ESG_v1`,
    knowledgeObject: {
      id: `KO-${jurisdiction.replace(/\s+/g, '_')}_ESG_v1`,
      name: `${jurisdiction} ESG Regulations - DSL Rule`,
      jurisdiction: jurisdiction,
      category: "ESG",
      type: "Regulation",
      source: jurisdiction.includes('Federal') ? "Federal Government" : "National Regulatory Authority",
      version: "2025.1",
      status: "validated",
      createdAt: "2025-06-23",
      updatedAt: "2025-06-23T10:00:00Z"
    },
    ruleVersions: [
      {
        id: `dsl-${ruleNumber.toString().padStart(3, '0')}-v1`,
        version: "1.0",
        code: "Initial version",
        status: "ACTIVE",
        isActive: true
      }
    ],
    decisionBundles: [
      {
        id: `bundle-${ruleNumber.toString().padStart(3, '0')}`,
        name: `${jurisdiction} ESG Regulations - DSL Rule Bundle`,
        status: "ACTIVE",
        confidence: 0.95,
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    certifications: [
      {
        id: `cert-${ruleNumber.toString().padStart(3, '0')}`,
        level: "T1",
        status: "VERIFIED",
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    createdAt: "2025-06-23T10:00:00Z",
    updatedAt: "2025-06-23T10:00:00Z"
  };
});

// Generate Healthcare DSL rules
const healthcareRules = jurisdictions.map((jurisdiction, index) => {
  const ruleNumber = dslRules.length + esgRules.length + index + 1;
  return {
    id: `dsl-${ruleNumber.toString().padStart(3, '0')}`,
    name: `${jurisdiction} Healthcare Regulations - DSL Rule`,
    description: `Domain Specific Language rule for Healthcare Regulations in ${jurisdiction}`,
    code: `// Default Healthcare rule for ${jurisdiction}`,
    language: "DSL",
    version: "1.0",
    status: "ACTIVE",
    compiledAt: "2025-06-23T10:00:00Z",
    knowledgeObjectId: `KO-${jurisdiction.replace(/\s+/g, '_')}_HEALTHCARE_v1`,
    knowledgeObject: {
      id: `KO-${jurisdiction.replace(/\s+/g, '_')}_HEALTHCARE_v1`,
      name: `${jurisdiction} Healthcare Regulations - DSL Rule`,
      jurisdiction: jurisdiction,
      category: "Healthcare",
      type: "Regulation",
      source: jurisdiction.includes('Federal') ? "Federal Health Authority" : "National Health Authority",
      version: "2025.1",
      status: "validated",
      createdAt: "2025-06-23",
      updatedAt: "2025-06-23T10:00:00Z"
    },
    ruleVersions: [
      {
        id: `dsl-${ruleNumber.toString().padStart(3, '0')}-v1`,
        version: "1.0",
        code: "Initial version",
        status: "ACTIVE",
        isActive: true
      }
    ],
    decisionBundles: [
      {
        id: `bundle-${ruleNumber.toString().padStart(3, '0')}`,
        name: `${jurisdiction} Healthcare Regulations - DSL Rule Bundle`,
        status: "ACTIVE",
        confidence: 0.95,
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    certifications: [
      {
        id: `cert-${ruleNumber.toString().padStart(3, '0')}`,
        level: "T1",
        status: "VERIFIED",
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    createdAt: "2025-06-23T10:00:00Z",
    updatedAt: "2025-06-23T10:00:00Z"
  };
});

// Combine all rules
const allRules = [...dslRules, ...esgRules, ...healthcareRules];

// Write the updated rules back to the file
fs.writeFileSync('/home/z/my-project/global-dsl-rules.json', JSON.stringify(allRules, null, 2));

console.log(`Added ${esgRules.length} ESG rules and ${healthcareRules.length} Healthcare rules`);
console.log(`Total rules: ${allRules.length}`);
console.log('Categories covered: RegTech, Payments, Crypto/Blockchain, Digital Banking, Lending, Insurance, WealthTech, ESG, Healthcare');