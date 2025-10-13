const fs = require('fs');
const path = require('path');

// Load existing decision bundles
const existingBundles = JSON.parse(fs.readFileSync('populated-decision-bundles.json', 'utf-8'));

console.log(`Loaded ${existingBundles.length} existing decision bundles`);

// Load updated DSL rules to get the new rule IDs
const dslRules = JSON.parse(fs.readFileSync('expanded-dsl-rules-with-missing-countries.json', 'utf-8'));

console.log(`Loaded ${dslRules.length} DSL rules`);

// Get the new rules (ESG and Healthcare domains)
const newRules = dslRules.filter(rule => 
  rule.knowledgeObject.category === 'ESG' || rule.knowledgeObject.category === 'Healthcare'
);

console.log(`Found ${newRules.length} new rules to generate bundles for`);

// Generate new decision bundles for the new rules
const newBundles = [];
let bundleCounter = existingBundles.length + 1;

// Tenant types for different domains
const tenantTypes = {
  'ESG': ['esg-firm', 'investment-fund', 'asset-manager', 'corporation', 'pension-fund'],
  'Healthcare': ['hospital', 'pharma-company', 'medical-device', 'research-institute', 'healthcare-provider']
};

// Agent types for different domains
const agentTypes = {
  'ESG': ['ESG_AGENT', 'CLIMATE_RISK_AGENT', 'SUSTAINABILITY_AGENT'],
  'Healthcare': ['HEALTHCARE_AGENT', 'CLINICAL_TRIAL_AGENT', 'DATA_PRIVACY_AGENT']
};

newRules.forEach(rule => {
  const domain = rule.knowledgeObject.category;
  const jurisdiction = rule.knowledgeObject.jurisdiction;
  
  // Generate 3 bundles per rule
  for (let i = 1; i <= 3; i++) {
    const tenantType = tenantTypes[domain][Math.floor(Math.random() * tenantTypes[domain].length)];
    const agentType = agentTypes[domain][Math.floor(Math.random() * agentTypes[domain].length)];
    
    const bundle = {
      bundle_id: `DB-${rule.id}-${i}`,
      tenant_id: `${tenantType}-${jurisdiction.replace(/\s+/g, '-')}-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
      jurisdiction: jurisdiction,
      agent_type: agentType,
      model_version: `${domain.toLowerCase().replace('/', '_')}-compliance-${Math.floor(Math.random() * 5) + 1}.${Math.floor(Math.random() * 10)}`,
      input_hash: `sha256:aW5wdXQtZHNsLTAw...`,
      output_hash: `sha256:b3V0cHV0LWRzbC0w...`,
      ko_refs: [rule.knowledgeObjectId],
      dsl_rule_refs: [rule.id],
      policy_verdicts: {
        [domain.toUpperCase().replace('/', '_')]: ['COMPLIANT', 'NON_COMPLIANT', 'REQUIRES_REVIEW', 'WITHIN_THRESHOLD'][Math.floor(Math.random() * 4)]
      },
      explainability: {
        method: Math.random() > 0.5 ? 'RULE' : 'ML',
        top_features: [
          ['complianceScore', 'riskLevel', 'disclosureQuality', 'reportingAccuracy'][Math.floor(Math.random() * 4)],
          ['regulatoryChanges', 'auditFindings', 'governanceMetrics', 'stakeholderImpact'][Math.floor(Math.random() * 4)],
          ['dataQuality', 'processEffectiveness', 'controlEffectiveness', 'monitoringFrequency'][Math.floor(Math.random() * 4)],
          ['performanceMetrics', 'improvementAreas', 'complianceHistory', 'riskAssessment'][Math.floor(Math.random() * 4)]
        ]
      },
      drift_score: Math.random() * 0.3,
      fairness_metrics: {
        group_gap: Math.random() * 0.2
      },
      data_residency: jurisdiction,
      timestamp: new Date(Date.now() + Math.random() * 86400000).toISOString(), // Random time in next 24h
      replay_time: Math.random() * 0.2,
      replay_status: ['success', 'failed', 'pending'][Math.floor(Math.random() * 3)],
      digital_signature: `sig_REItZHNsLTAw${rule.id.split('-')[1]}-${i}...`,
      provenance: {
        knowledge_objects: [
          {
            ko_id: rule.knowledgeObjectId,
            title: rule.knowledgeObject.name,
            confidence: 'HIGH',
            publisher: rule.knowledgeObject.source,
            effective_date: rule.knowledgeObject.version
          }
        ],
        rule_lineage: [
          {
            rule_id: rule.id,
            rule_name: rule.name,
            compilation_timestamp: rule.compiledAt,
            status: rule.status
          }
        ]
      }
    };
    
    newBundles.push(bundle);
    bundleCounter++;
  }
});

console.log(`Generated ${newBundles.length} new decision bundles`);

// Combine existing and new bundles
const allBundles = [...existingBundles, ...newBundles];

console.log(`Total decision bundles now: ${allBundles.length}`);

// Save the updated bundles
fs.writeFileSync('populated-decision-bundles.json', JSON.stringify(allBundles, null, 2));

console.log('Successfully updated decision bundles');

// Verify the statistics
const domains = [...new Set(allBundles.map(bundle => {
  const ruleRef = bundle.dsl_rule_refs[0];
  const rule = dslRules.find(r => r.id === ruleRef);
  return rule ? rule.knowledgeObject.category : 'Unknown';
}))];

console.log('Domains in decision bundles:', domains);
console.log(`Total domains: ${domains.length}`);