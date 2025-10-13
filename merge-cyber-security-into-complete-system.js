const fs = require('fs');

console.log('=== MERGING CYBER SECURITY INTO COMPLETE SYSTEM ===\n');

// 1. Load the complete system with 8,240 rules
console.log('1. Loading complete system with 8,240 rules...');
const completeSystem = JSON.parse(fs.readFileSync('./expanded-dsl-rules-with-missing-countries.json', 'utf8'));
console.log(`✅ Loaded complete system: ${completeSystem.length} rules`);

// 2. Load the corrected cyber security rules
console.log('\n2. Loading corrected cyber security rules...');
const cyberSecurityRules = JSON.parse(fs.readFileSync('./cyber-security-dsl-rules.json', 'utf8'));
console.log(`✅ Loaded cyber security rules: ${cyberSecurityRules.length} rules`);

// 3. Process cyber security rules to ensure they're properly classified under RegTech
console.log('\n3. Processing cyber security rules for RegTech classification...');
const processedCyberRules = cyberSecurityRules.map((rule, index) => {
  // Create a new rule with proper classification
  const newRule = {
    ...rule,
    id: `dsl-cyber-${String(index + 1).padStart(3, '0')}`, // Ensure unique IDs
    name: rule.name.replace(' - DSL Rule', ' - RegTech DSL Rule'),
    description: rule.description.replace('Domain Specific Language rule for', 'Domain Specific Language rule for RegTech compliance with'),
    knowledgeObject: {
      ...rule.knowledgeObject,
      category: 'RegTech', // Ensure RegTech classification
      name: rule.knowledgeObject.name.replace(' - Cyber Security Regulation', ' - Regulation')
    }
  };
  return newRule;
});

console.log(`✅ Processed ${processedCyberRules.length} cyber security rules for RegTech`);

// 4. Merge the complete system with cyber security rules
console.log('\n4. Merging cyber security rules into complete system...');
const mergedSystem = [...completeSystem, ...processedCyberRules];
console.log(`✅ Merged system total: ${mergedSystem.length} rules`);

// 5. Verify the merge
console.log('\n5. Verifying the merge...');
const regTechRules = mergedSystem.filter(rule => rule.knowledgeObject.category === 'RegTech');
const cyberSecurityRulesInMerged = mergedSystem.filter(rule => 
  rule.name.includes('NIS2') || 
  rule.name.includes('DORA') || 
  rule.name.includes('CISA') || 
  rule.name.includes('Cyber Essentials') || 
  (rule.name.includes('CSA') && rule.name.includes('Cybersecurity')) || 
  rule.name.includes('ACSC') || 
  rule.name.includes('Cybersecurity') ||
  rule.name.includes('MLPS') ||
  rule.name.includes('ISMS') ||
  (rule.name.includes('PIPEDA') && rule.name.includes('Cybersecurity'))
);

console.log(`✅ RegTech rules in merged system: ${regTechRules.length}`);
console.log(`✅ Cyber security rules in merged system: ${cyberSecurityRulesInMerged.length}`);

// 6. Check domain distribution
console.log('\n6. Checking domain distribution...');
const domains = {};
mergedSystem.forEach(rule => {
  const domain = rule.knowledgeObject?.category || 'Unknown';
  domains[domain] = (domains[domain] || 0) + 1;
});

console.log('Domain distribution:');
Object.entries(domains).forEach(([domain, count]) => {
  console.log(`${domain}: ${count} rules`);
});

// 7. Save the complete corrected system
console.log('\n7. Saving complete corrected system...');
const outputFilename = 'complete-dsl-rules-with-cybersecurity.json';
fs.writeFileSync(outputFilename, JSON.stringify(mergedSystem, null, 2));
console.log(`✅ Saved complete corrected system to: ${outputFilename}`);

// 8. Generate summary
console.log('\n8. Generating summary...');
console.log('=== MERGE COMPLETE ===');
console.log(`Original system: ${completeSystem.length} rules`);
console.log(`Added cyber security: ${processedCyberRules.length} rules`);
console.log(`Final system: ${mergedSystem.length} rules`);
console.log(`Domain count: ${Object.keys(domains).length}`);
console.log(`Cyber security rules under RegTech: ${cyberSecurityRulesInMerged.length}`);

console.log('\n✅ SUCCESS: Complete system with cyber security integration ready!');