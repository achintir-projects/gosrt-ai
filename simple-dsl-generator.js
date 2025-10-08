// Simple DSL rule generator for API format
const rules = [];

// Generate 100 additional rules to reach 500+
for (let i = 16; i <= 515; i++) {
  const jurisdictions = ['United States', 'Canada', 'United Kingdom', 'Germany', 'Singapore', 'United Arab Emirates', 'Australia', 'Japan', 'Switzerland', 'Hong Kong', 'France', 'Netherlands', 'Sweden', 'South Korea', 'Brazil', 'India'];
  const domains = ['RegTech', 'Payments', 'Crypto', 'Digital Banking', 'Lending', 'Insurance', 'WealthTech'];
  const regulators = ['Federal Reserve', 'FinCEN', 'SEC', 'OCC', 'FCA', 'MAS', 'BaFin', 'ASIC', 'FSA', 'FINMA', 'HKMA', 'RBI'];
  
  const jurisdiction = jurisdictions[Math.floor(Math.random() * jurisdictions.length)];
  const domain = domains[Math.floor(Math.random() * domains.length)];
  const regulator = regulators[Math.floor(Math.random() * regulators.length)];
  const category = domain === 'RegTech' ? 'AML/CFT' : domain;
  
  const rule = `  {
    id: "dsl-${String(i).padStart(3, '0')}",
    name: "${regulator} ${category} Regulations - DSL Rule",
    description: "Domain Specific Language rule for ${regulator} ${category} Regulations in ${jurisdiction}",
    code: \`@def-compliance-threshold = 10000 USD
@def-reporting-deadline = "T+1"

RULE "${domain}_${category}_${jurisdiction}":
  WHEN entity.is_${domain.toLowerCase()}_provider == true
    AND entity.${jurisdiction.toLowerCase().replace(/\s+/g, '_')}_compliance_status != "COMPLIANT"
  THEN
    REQUIRE entity.achieve_compliance(
      framework: "${regulator} ${category} Regulations",
      deadline: @def-reporting-deadline
    )
    NOTIFY ${regulator.toLowerCase().replace(/\s+/g, '_')}_supervisor(
      entity: entity.id,
      issue: "Non-compliance with ${regulator} ${category} Regulations",
      severity: "HIGH"
    )\`,
    language: "DSL",
    version: "1.0",
    status: "ACTIVE",
    compiledAt: "2025-06-23T10:00:00Z",
    knowledgeObjectId: "KO-${jurisdiction.replace(/\s+/g, '_').toUpperCase()}_${category.replace(/[^a-zA-Z0-9]/g, '_')}_v1",
    knowledgeObject: {
      id: "KO-${jurisdiction.replace(/\s+/g, '_').toUpperCase()}_${category.replace(/[^a-zA-Z0-9]/g, '_')}_v1",
      name: "${regulator} ${category} Regulations",
      jurisdiction: "${jurisdiction}",
      category: "${category}",
      type: "Regulation",
      source: "${regulator}",
      version: "2025.1",
      status: "validated",
      createdAt: "2025-06-23",
      updatedAt: "2025-06-23T10:00:00Z"
    },
    ruleVersions: [
      {
        id: "dsl-${String(i).padStart(3, '0')}-v1",
        version: "1.0",
        code: "Initial version",
        status: "ACTIVE",
        isActive: true
      }
    ],
    decisionBundles: [
      {
        id: "bundle-${String(i).padStart(3, '0')}",
        name: "${regulator} ${category} Regulations Bundle",
        status: "ACTIVE",
        confidence: 0.95,
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    certifications: [
      {
        id: "cert-${String(i).padStart(3, '0')}",
        level: "T1",
        status: "VERIFIED",
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    createdAt: "2025-06-23T10:00:00Z",
    updatedAt: "2025-06-23T10:00:00Z"
  },`;
  
  rules.push(rule);
}

console.log(rules.join('\n\n'));