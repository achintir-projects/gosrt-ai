const fs = require('fs');
const path = require('path');

// Load existing DSL rules
const existingRules = JSON.parse(fs.readFileSync('expanded-dsl-rules-with-missing-countries.json', 'utf-8'));

console.log(`Loaded ${existingRules.length} existing rules`);

// Define the missing domains with their patterns
const missingDomains = [
  {
    name: 'ESG',
    jurisdictions: ['United States', 'United Kingdom', 'European Union', 'Canada', 'Australia'],
    regulators: ['SEC', 'FCA', 'ESA', 'CSA', 'ASIC'],
    rulePatterns: [
      {
        name: 'ESG Disclosure Requirements',
        codeTemplate: `@def-esg-threshold = 1000000 USD
@def-reporting-frequency = "annual"

RULE "ESG_Disclosure_{jurisdiction}":
  WHEN entity.is_public_company == true
    AND entity.esg_disclosure_score < 0.7
  THEN
    REQUIRE entity.improve_esg_disclosure(
      target_score: 0.8,
      reporting_frequency: @def-reporting-frequency,
      deadline: "90_days"
    )
    NOTIFY esg_regulator(
      entity: entity.id,
      issue: "ESG disclosure requirements not met",
      severity: "MEDIUM"
    )`
      },
      {
        name: 'Climate Risk Reporting',
        codeTemplate: `@def-carbon-threshold = 50000 tonnes
@def-risk-assessment-level = "comprehensive"

RULE "Climate_Risk_{jurisdiction}":
  WHEN entity.carbon_footprint >= @def-carbon-threshold
    AND entity.climate_risk_assessment != @def-risk-assessment-level
  THEN
    REQUIRE entity.conduct_climate_risk_assessment(
      assessment_level: @def-risk-assessment-level,
      mitigation_plan: true,
      deadline: "120_days"
    )
    NOTIFY climate_regulator(
      entity: entity.id,
      issue: "Climate risk assessment requirements not met",
      severity: "HIGH"
    )`
      }
    ]
  },
  {
    name: 'Healthcare',
    jurisdictions: ['United States', 'United Kingdom', 'European Union', 'Canada', 'Australia'],
    regulators: ['FDA', 'MHRA', 'EMA', 'Health Canada', 'TGA'],
    rulePatterns: [
      {
        name: 'Healthcare Data Privacy',
        codeTemplate: `@def-data-threshold = 1000 records
@def-consent-standard = "explicit"

RULE "Healthcare_Data_Privacy_{jurisdiction}":
  WHEN entity.processes_health_data == true
    AND entity.patient_consent_standard != @def-consent-standard
  THEN
    REQUIRE entity.implement_data_privacy(
      consent_standard: @def-consent-standard,
      data_minimization: true,
      deadline: "60_days"
    )
    NOTIFY health_privacy_regulator(
      entity: entity.id,
      issue: "Healthcare data privacy requirements not met",
      severity: "CRITICAL"
    )`
      },
      {
        name: 'Clinical Trial Compliance',
        codeTemplate: `@def-trial-threshold = 100 participants
@def-safety-protocol = "ICH_GCP"

RULE "Clinical_Trial_Compliance_{jurisdiction}":
  WHEN entity.conducts_clinical_trials == true
    AND entity.trial_participants >= @def-trial-threshold
    AND entity.safety_protocol != @def-safety-protocol
  THEN
    REQUIRE entity.implement_safety_protocol(
      protocol_standard: @def-safety-protocol,
      safety_monitoring: true,
      deadline: "45_days"
    )
    NOTIFY clinical_trial_regulator(
      entity: entity.id,
      issue: "Clinical trial safety protocol requirements not met",
      severity: "HIGH"
    )`
      }
    ]
  }
];

// Generate new rules for missing domains
const newRules = [];
let ruleIdCounter = existingRules.length + 1;

missingDomains.forEach(domain => {
  domain.jurisdictions.forEach((jurisdiction, jurisIndex) => {
    domain.regulators.forEach((regulator, regIndex) => {
      domain.rulePatterns.forEach((pattern, patternIndex) => {
        const ruleId = `dsl-${String(ruleIdCounter).padStart(3, '0')}`;
        const koId = `KO-${jurisdiction.replace(/\s+/g, '_')}_${domain.name.replace(/\//g, '_').replace(/\s+/g, '_')}_v1`;
        
        // Generate rule code by replacing placeholders
        let ruleCode = pattern.codeTemplate.replace(/{jurisdiction}/g, jurisdiction.replace(/\s+/g, '_'));
        
        const newRule = {
          id: ruleId,
          name: `${regulator} ${pattern.name} - DSL Rule`,
          description: `Domain Specific Language rule for ${pattern.name} in ${jurisdiction}`,
          code: ruleCode,
          language: 'DSL',
          version: '1.0',
          status: 'ACTIVE',
          compiledAt: '2025-06-23T10:00:00Z',
          knowledgeObjectId: koId,
          knowledgeObject: {
            id: koId,
            name: `${regulator} ${pattern.name} - DSL Rule`,
            jurisdiction: jurisdiction,
            category: domain.name,
            type: 'Regulation',
            source: regulator,
            version: '2025.1',
            status: 'validated',
            createdAt: '2025-06-23',
            updatedAt: '2025-06-23T10:00:00Z'
          },
          ruleVersions: [
            {
              id: `${ruleId}-v1`,
              version: '1.0',
              code: 'Initial version',
              status: 'ACTIVE',
              isActive: true
            }
          ],
          decisionBundles: [
            {
              id: `${ruleId}-bundle-1`,
              name: `${regulator} ${pattern.name.replace(' Requirements', '')} Bundle`,
              status: 'ACTIVE',
              confidence: 0.9 + Math.random() * 0.09,
              createdAt: '2025-09-' + String(Math.floor(Math.random() * 28) + 1).padStart(2, '0') + 'T00:19:27.299Z'
            },
            {
              id: `${ruleId}-bundle-2`,
              name: `${regulator} Risk Assessment Bundle`,
              status: 'ACTIVE',
              confidence: 0.85 + Math.random() * 0.14,
              createdAt: '2025-09-' + String(Math.floor(Math.random() * 28) + 1).padStart(2, '0') + 'T00:19:27.299Z'
            },
            {
              id: `${ruleId}-bundle-3`,
              name: `${regulator} Compliance Verification Bundle`,
              status: 'ACTIVE',
              confidence: 0.88 + Math.random() * 0.11,
              createdAt: '2025-09-' + String(Math.floor(Math.random() * 28) + 1).padStart(2, '0') + 'T00:19:27.299Z'
            }
          ],
          certifications: [
            {
              id: `${ruleId}-cert-1`,
              level: `T${Math.floor(Math.random() * 3) + 1}`,
              status: ['VERIFIED', 'PENDING', 'EXPIRED'][Math.floor(Math.random() * 3)],
              createdAt: '2025-' + String(Math.floor(Math.random() * 12) + 1).padStart(2, '0') + '-' + String(Math.floor(Math.random() * 28) + 1).padStart(2, '0') + 'T00:19:27.299Z'
            }
          ],
          createdAt: '2025-06-23T10:00:00Z',
          updatedAt: '2025-10-08T00:19:27.299Z'
        };
        
        newRules.push(newRule);
        ruleIdCounter++;
      });
    });
  });
});

console.log(`Generated ${newRules.length} new rules for missing domains`);

// Combine existing and new rules
const allRules = [...existingRules, ...newRules];

console.log(`Total rules now: ${allRules.length}`);

// Save the updated rules
fs.writeFileSync('expanded-dsl-rules-with-missing-countries.json', JSON.stringify(allRules, null, 2));

console.log('Successfully updated DSL rules with missing domains');

// Verify the domains
const domains = [...new Set(allRules.map(rule => rule.knowledgeObject.category))];
console.log('Updated domains:', domains);
console.log(`Total domains: ${domains.length}`);