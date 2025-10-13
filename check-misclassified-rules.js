const fs = require('fs');

console.log('=== CHECKING MISCLASSIFIED CYBER SECURITY RULES ===\n');

try {
  const correctedRules = JSON.parse(fs.readFileSync('./global-dsl-rules-corrected.json', 'utf8'));
  
  // Find all potential cyber security rules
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
  
  console.log(`Total cyber security related rules found: ${cyberSecurityRules.length}\n`);
  
  console.log('=== RULE CLASSIFICATION ANALYSIS ===');
  cyberSecurityRules.forEach((rule, index) => {
    const isRegTech = rule.knowledgeObject.category === 'RegTech';
    const status = isRegTech ? '✅ CORRECT' : '❌ NEEDS CORRECTION';
    console.log(`${index + 1}. ${rule.name}`);
    console.log(`   Category: ${rule.knowledgeObject.category}`);
    console.log(`   Status: ${status}`);
    console.log('');
  });
  
  // Find rules that need correction
  const needsCorrection = cyberSecurityRules.filter(rule => 
    rule.knowledgeObject.category !== 'RegTech'
  );
  
  if (needsCorrection.length > 0) {
    console.log('=== RULES THAT NEED CORRECTION ===');
    needsCorrection.forEach((rule, index) => {
      console.log(`${index + 1}. ID: ${rule.id}`);
      console.log(`   Name: ${rule.name}`);
      console.log(`   Current Category: ${rule.knowledgeObject.category}`);
      console.log(`   Should Be: RegTech`);
      console.log('');
    });
    
    console.log('These rules need to be manually corrected to RegTech category.');
  } else {
    console.log('✅ All cyber security rules are correctly classified under RegTech.');
  }
  
} catch (error) {
  console.log('❌ Error:', error.message);
}