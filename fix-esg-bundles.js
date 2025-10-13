const fs = require('fs');
const path = require('path');

// Load current decision bundles
const currentBundles = JSON.parse(fs.readFileSync('populated-decision-bundles.json', 'utf-8'));

// Load DSL rules
const dslRules = JSON.parse(fs.readFileSync('expanded-dsl-rules-with-missing-countries.json', 'utf-8'));

// Find ESG rules
const esgRules = dslRules.filter(rule => rule.knowledgeObject.category === 'ESG');
console.log(`Found ${esgRules.length} ESG rules`);

// Check if ESG bundles exist
const esgBundles = currentBundles.filter(bundle => {
  const ruleRef = bundle.dsl_rule_refs[0];
  const rule = dslRules.find(r => r.id === ruleRef);
  return rule && rule.knowledgeObject.category === 'ESG';
});

console.log(`Found ${esgBundles.length} existing ESG bundles`);

// If no ESG bundles found, generate them
if (esgBundles.length === 0) {
  console.log('Generating ESG bundles...');
  
  const newESGBundles = [];
  let bundleCounter = currentBundles.length + 1;
  
  esgRules.forEach(rule => {
    const jurisdiction = rule.knowledgeObject.jurisdiction;
    
    // Generate 3 bundles per ESG rule
    for (let i = 1; i <= 3; i++) {
      const tenantTypes = ['esg-firm', 'investment-fund', 'asset-manager', 'corporation', 'pension-fund'];
      const agentTypes = ['ESG_AGENT', 'CLIMATE_RISK_AGENT', 'SUSTAINABILITY_AGENT'];
      
      const tenantType = tenantTypes[Math.floor(Math.random() * tenantTypes.length)];
      const agentType = agentTypes[Math.floor(Math.random() * agentTypes.length)];
      
      const bundle = {
        bundle_id: `DB-${rule.id}-${i}`,
        tenant_id: `${tenantType}-${jurisdiction.replace(/\s+/g, '-')}-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
        jurisdiction: jurisdiction,
        agent_type: agentType,
        model_version: `esg-compliance-${Math.floor(Math.random() * 5) + 1}.${Math.floor(Math.random() * 10)}`,
        input_hash: `sha256:aW5wdXQtZHNsLTAw...`,
        output_hash: `sha256:b3V0cHV0LWRzbC0w...`,
        ko_refs: [rule.knowledgeObjectId],
        dsl_rule_refs: [rule.id],
        policy_verdicts: {
          'ESG': ['COMPLIANT', 'NON_COMPLIANT', 'REQUIRES_REVIEW', 'WITHIN_THRESHOLD'][Math.floor(Math.random() * 4)]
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
        timestamp: new Date(Date.now() + Math.random() * 86400000).toISOString(),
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
      
      newESGBundles.push(bundle);
      bundleCounter++;
    }
  });
  
  console.log(`Generated ${newESGBundles.length} ESG bundles`);
  
  // Add to existing bundles
  const allBundles = [...currentBundles, ...newESGBundles];
  
  // Save updated bundles
  fs.writeFileSync('populated-decision-bundles.json', JSON.stringify(allBundles, null, 2));
  
  console.log(`Total decision bundles now: ${allBundles.length}`);
  
  // Verify domains
  const domains = [...new Set(allBundles.map(bundle => {
    const ruleRef = bundle.dsl_rule_refs[0];
    const rule = dslRules.find(r => r.id === ruleRef);
    return rule ? rule.knowledgeObject.category : 'Unknown';
  }))];
  
  console.log('Updated domains:', domains);
  console.log(`Total domains: ${domains.length}`);
} else {
  console.log('ESG bundles already exist');
}