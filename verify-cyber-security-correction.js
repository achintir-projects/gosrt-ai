const fs = require('fs');

console.log('=== VERIFYING CYBER SECURITY CORRECTION ===\n');

// 1. Verify corrected rules file
console.log('1. Checking corrected rules file...');
try {
  const correctedRules = JSON.parse(fs.readFileSync('./global-dsl-rules-corrected.json', 'utf8'));
  console.log(`✅ Total rules in corrected file: ${correctedRules.length}`);
  
  // Find cyber security rules (excluding CSA Crypto/Blockchain which are not cyber security)
  const cyberSecurityRules = correctedRules.filter(rule => 
    (rule.name.includes('NIS2') || 
     rule.name.includes('DORA') || 
     rule.name.includes('CISA') || 
     rule.name.includes('Cyber Essentials') || 
     (rule.name.includes('CSA') && rule.name.includes('Cybersecurity')) || 
     rule.name.includes('ACSC') || 
     rule.name.includes('Cybersecurity') ||
     rule.name.includes('MLPS') ||
     rule.name.includes('ISMS') ||
     (rule.name.includes('PIPEDA') && rule.name.includes('Cybersecurity')))
  );
  
  console.log(`✅ Cyber security rules found: ${cyberSecurityRules.length}`);
  
  // Check if all cyber security rules are under RegTech category
  const regTechCyberRules = cyberSecurityRules.filter(rule => 
    rule.knowledgeObject.category === 'RegTech'
  );
  
  console.log(`✅ Cyber security rules under RegTech: ${regTechCyberRules.length}`);
  
  if (regTechCyberRules.length === cyberSecurityRules.length) {
    console.log('✅ All cyber security rules correctly classified under RegTech');
  } else {
    console.log('❌ Some cyber security rules not under RegTech category');
  }
  
  // Show domains
  const domains = [...new Set(correctedRules.map(rule => rule.knowledgeObject.category))];
  console.log(`✅ Current domains: ${domains.join(', ')}`);
  console.log(`✅ Total domain count: ${domains.length}`);
  
} catch (error) {
  console.log('❌ Error reading corrected rules file:', error.message);
}

console.log('\n2. Checking API route configuration...');
try {
  const apiRoute = fs.readFileSync('./app/api/dsl-rules/route.ts', 'utf8');
  if (apiRoute.includes('global-dsl-rules-corrected.json')) {
    console.log('✅ API route uses corrected rules file');
  } else {
    console.log('❌ API route not using corrected rules file');
  }
  
  if (apiRoute.includes('Cyber Security under RegTech')) {
    console.log('✅ API route status message corrected');
  } else {
    console.log('❌ API route status message not corrected');
  }
} catch (error) {
  console.log('❌ Error reading API route:', error.message);
}

console.log('\n3. Checking specification document...');
try {
  const spec = fs.readFileSync('./GOSRT AI STANDARD V1.0/SPECIFICATION.md', 'utf8');
  if (spec.includes('RegTech (includes Cyber Security laws)')) {
    console.log('✅ Specification document corrected');
  } else {
    console.log('❌ Specification document not corrected');
  }
} catch (error) {
  console.log('❌ Error reading specification document:', error.message);
}

console.log('\n4. Checking main page...');
try {
  const mainPage = fs.readFileSync('./src/app/page.tsx', 'utf8');
  if (mainPage.includes('"Regulatory Categories", value: "9"')) {
    console.log('✅ Main page stats corrected to 9 categories');
  } else {
    console.log('❌ Main page stats not corrected');
  }
  
  if (mainPage.includes('51 countries and 9 categories')) {
    console.log('✅ Main page description corrected to 9 categories');
  } else {
    console.log('❌ Main page description not corrected');
  }
} catch (error) {
  console.log('❌ Error reading main page:', error.message);
}

console.log('\n5. Checking summary document...');
try {
  const summary = fs.readFileSync('./CYBER_SECURITY_CORRECTION_SUMMARY.md', 'utf8');
  if (summary.includes('Status: ✅ Successfully implemented')) {
    console.log('✅ Summary document indicates successful implementation');
  } else {
    console.log('❌ Summary document not updated');
  }
} catch (error) {
  console.log('❌ Error reading summary document:', error.message);
}

console.log('\n=== VERIFICATION COMPLETE ===');
console.log('If all checks show ✅, the cyber security correction has been successfully implemented.');
console.log('Cyber security is now properly classified as laws within the RegTech domain, not as a separate domain.');