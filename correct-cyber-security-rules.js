const fs = require('fs');

// Read the merged DSL rules with cyber security
const mergedRules = JSON.parse(fs.readFileSync('./global-dsl-rules-with-cybersecurity.json', 'utf8'));

// Read the original global DSL rules (without cyber security)
const originalRules = JSON.parse(fs.readFileSync('./global-dsl-rules.json', 'utf8'));

// Correct cyber security rules by changing category from "Cyber Security" to "RegTech"
const correctedRules = mergedRules.map(rule => {
  if (rule.knowledgeObject.category === 'Cyber Security') {
    // Create a corrected copy of the rule
    const correctedRule = { ...rule };
    
    // Update the knowledge object category
    correctedRule.knowledgeObject = { ...rule.knowledgeObject };
    correctedRule.knowledgeObject.category = 'RegTech';
    
    // Update the name to indicate it's a cyber security regulation under RegTech
    correctedRule.knowledgeObject.name = rule.knowledgeObject.name.replace(' - Cyber Security Regulation', ' - Regulation');
    correctedRule.name = rule.name.replace(' - DSL Rule', ' - RegTech DSL Rule');
    
    // Update description
    correctedRule.description = rule.description.replace('Domain Specific Language rule for', 'Domain Specific Language rule for RegTech compliance with');
    
    return correctedRule;
  }
  return rule;
});

// Write the corrected rules
fs.writeFileSync('./global-dsl-rules-corrected.json', JSON.stringify(correctedRules, null, 2));

console.log(`Successfully corrected ${correctedRules.length} total rules`);
console.log(`Original rules: ${originalRules.length}`);
console.log(`Added cyber security rules: ${correctedRules.length - originalRules.length}`);

// Generate summary of corrections
const cyberSecurityRules = correctedRules.filter(rule => 
  rule.name.includes('NIS2') || 
  rule.name.includes('DORA') || 
  rule.name.includes('CISA') || 
  rule.name.includes('Cyber Essentials') || 
  rule.name.includes('CSA') || 
  rule.name.includes('ACSC') || 
  rule.name.includes('Cybersecurity') ||
  rule.name.includes('MLPS') ||
  rule.name.includes('ISMS') ||
  rule.name.includes('PIPEDA')
);

console.log('\n=== CORRECTED CYBER SECURITY RULES SUMMARY ===');
console.log(`Total Cyber Security Rules (under RegTech): ${cyberSecurityRules.length}`);
console.log('Corrected Regulations Included:');

cyberSecurityRules.forEach(rule => {
  console.log(`- ${rule.name}`);
});

console.log('\n=== KEY CHANGES ===');
console.log('1. Category changed from "Cyber Security" to "RegTech"');
console.log('2. Rule names updated to reflect RegTech context');
console.log('3. Descriptions updated to indicate RegTech compliance');
console.log('4. Cyber security is now a set of laws within RegTech domain, not a separate domain');