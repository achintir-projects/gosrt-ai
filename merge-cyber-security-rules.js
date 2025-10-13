const fs = require('fs');

// Read existing global DSL rules
const existingRules = JSON.parse(fs.readFileSync('./global-dsl-rules.json', 'utf8'));

// Read new cyber security rules
const cyberSecurityRules = JSON.parse(fs.readFileSync('./cyber-security-dsl-rules.json', 'utf8'));

// Merge the rules
const mergedRules = [...existingRules, ...cyberSecurityRules];

// Write the merged rules to a new file
fs.writeFileSync('./global-dsl-rules-with-cybersecurity.json', JSON.stringify(mergedRules, null, 2));

console.log(`Successfully merged ${existingRules.length} existing rules with ${cyberSecurityRules.length} cyber security rules`);
console.log(`Total rules: ${mergedRules.length}`);

// Generate summary
const cyberSecurityCount = cyberSecurityRules.length;
const jurisdictions = [...new Set(cyberSecurityRules.map(rule => rule.knowledgeObject.jurisdiction))];
const regulations = cyberSecurityRules.map(rule => rule.knowledgeObject.name);

console.log('\n=== CYBER SECURITY DOMAIN SUMMARY ===');
console.log(`Total Cyber Security Rules: ${cyberSecurityCount}`);
console.log(`Jurisdictions Covered: ${jurisdictions.join(', ')}`);
console.log('\nKey Regulations Included:');
regulations.forEach(reg => console.log(`- ${reg}`));

console.log('\n=== COMPLIANCE PENALTIES OVERVIEW ===');
console.log('EU NIS2: Up to €32 million or 6% of global annual turnover');
console.log('EU DORA: Up to €5 million or 1% of daily global turnover');
console.log('US CISA: Regulatory enforcement and contractual penalties');
console.log('UK Cyber Essentials: Contract requirements and supply chain exclusion');
console.log('Singapore CSA: Financial penalties and regulatory action');
console.log('Australia ACSC: Regulatory enforcement and reputational damage');
console.log('UAE Cybersecurity: Legal action and operational restrictions');
console.log('China MLPS: Fines, business suspension, and criminal liability');
console.log('Japan ISMS/APPI: Regulatory guidance and reputational impact');
console.log('Canada PIPEDA: Up to CAD $100,000 per violation');