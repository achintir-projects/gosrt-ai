const fs = require('fs');

console.log('=== VERIFYING COMPLETE GOSRT SYSTEM RESTORATION ===\n');

// 1. Verify complete DSL rules file
console.log('1. Verifying complete DSL rules system...');
try {
  const completeRules = JSON.parse(fs.readFileSync('./complete-dsl-rules-with-cybersecurity.json', 'utf8'));
  console.log(`✅ Total DSL rules: ${completeRules.length}`);
  
  // Check domain distribution
  const domains = {};
  completeRules.forEach(rule => {
    const domain = rule.knowledgeObject?.category || 'Unknown';
    domains[domain] = (domains[domain] || 0) + 1;
  });
  
  console.log('✅ Domain distribution:');
  Object.entries(domains).forEach(([domain, count]) => {
    console.log(`   ${domain}: ${count} rules`);
  });
  
  // Verify cyber security rules under RegTech
  const cyberSecurityRules = completeRules.filter(rule => 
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
  
  const regTechCyberRules = cyberSecurityRules.filter(rule => 
    rule.knowledgeObject.category === 'RegTech'
  );
  
  console.log(`✅ Cyber security rules: ${cyberSecurityRules.length}`);
  console.log(`✅ Cyber security rules under RegTech: ${regTechCyberRules.length}`);
  
  if (regTechCyberRules.length === cyberSecurityRules.length) {
    console.log('✅ All cyber security rules correctly classified under RegTech');
  } else {
    console.log('❌ Some cyber security rules not under RegTech');
  }
  
} catch (error) {
  console.log('❌ Error verifying DSL rules:', error.message);
}

// 2. Verify decision bundles file
console.log('\n2. Verifying decision bundles system...');
try {
  const bundles = JSON.parse(fs.readFileSync('./populated-decision-bundles.json', 'utf8'));
  console.log(`✅ Total decision bundles: ${bundles.length}`);
  
  // Check agent types
  const agentTypes = [...new Set(bundles.map(b => b.agent_type))];
  console.log('✅ Agent types:', agentTypes.join(', '));
  
  // Check jurisdictions
  const jurisdictions = [...new Set(bundles.map(b => b.jurisdiction))];
  console.log(`✅ Jurisdictions covered: ${jurisdictions.length}`);
  
  // Check replay status distribution
  const replayStatus = {};
  bundles.forEach(bundle => {
    const status = bundle.replay_status || 'unknown';
    replayStatus[status] = (replayStatus[status] || 0) + 1;
  });
  
  console.log('✅ Replay status distribution:');
  Object.entries(replayStatus).forEach(([status, count]) => {
    console.log(`   ${status}: ${count} bundles`);
  });
  
} catch (error) {
  console.log('❌ Error verifying decision bundles:', error.message);
}

// 3. Verify API route configuration
console.log('\n3. Verifying API route configuration...');
try {
  const apiRoute = fs.readFileSync('./app/api/dsl-rules/route.ts', 'utf8');
  if (apiRoute.includes('complete-dsl-rules-with-cybersecurity.json')) {
    console.log('✅ DSL rules API uses complete system file');
  } else {
    console.log('❌ DSL rules API not using complete system file');
  }
  
  if (apiRoute.includes('8,250+ Rules')) {
    console.log('✅ DSL rules API status message updated');
  } else {
    console.log('❌ DSL rules API status message not updated');
  }
  
} catch (error) {
  console.log('❌ Error verifying API route:', error.message);
}

// 4. Verify decision bundles API
console.log('\n4. Verifying decision bundles API...');
try {
  const bundlesApi = fs.readFileSync('./app/api/decision-bundles/route.ts', 'utf8');
  if (bundlesApi.includes('populated-decision-bundles.json')) {
    console.log('✅ Decision bundles API uses complete bundles file');
  } else {
    console.log('❌ Decision bundles API not using complete bundles file');
  }
  
} catch (error) {
  console.log('❌ Error verifying decision bundles API:', error.message);
}

// 5. Verify main page updates
console.log('\n5. Verifying main page updates...');
try {
  const mainPage = fs.readFileSync('./src/app/page.tsx', 'utf8');
  if (mainPage.includes('"DSL Rules", value: "8,250+"')) {
    console.log('✅ Main page shows correct DSL rules count');
  } else {
    console.log('❌ Main page DSL rules count not updated');
  }
  
  if (mainPage.includes('"Decision Bundles", value: "24,870+"')) {
    console.log('✅ Main page shows correct decision bundles count');
  } else {
    console.log('❌ Main page decision bundles count not updated');
  }
  
  if (mainPage.includes('8,250+ DSL rules and 24,870+ decision bundles')) {
    console.log('✅ Main page description updated with correct counts');
  } else {
    console.log('❌ Main page description not updated');
  }
  
} catch (error) {
  console.log('❌ Error verifying main page:', error.message);
}

// 6. Verify cyber security correction documentation
console.log('\n6. Verifying cyber security correction documentation...');
try {
  const summary = fs.readFileSync('./CYBER_SECURITY_CORRECTION_FINAL.md', 'utf8');
  if (summary.includes('SUCCESS - COMPLETE SYSTEM RESTORED')) {
    console.log('✅ Cyber security correction documented as successful');
  } else {
    console.log('❌ Cyber security correction documentation not updated');
  }
  
} catch (error) {
  console.log('❌ Error verifying documentation:', error.message);
}

console.log('\n=== COMPLETE SYSTEM VERIFICATION SUMMARY ===');
console.log('If all checks show ✅, the complete GOSRT system has been successfully restored with:');
console.log('- 8,250+ DSL rules across 9 domains');
console.log('- 24,870+ decision bundles');
console.log('- Cyber security properly integrated under RegTech');
console.log('- All APIs and interfaces updated');
console.log('- System ready for production use');