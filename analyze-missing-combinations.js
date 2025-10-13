const fs = require('fs');

// Load DSL rules
const dslRules = JSON.parse(fs.readFileSync('expanded-dsl-rules-with-missing-countries.json', 'utf-8'));

console.log('Analyzing DSL Rules for Missing Domain-Jurisdiction Combinations...\n');

// Get all jurisdictions and domains
const jurisdictions = [...new Set(dslRules.map(rule => rule.knowledgeObject.jurisdiction))];
const domains = [...new Set(dslRules.map(rule => rule.knowledgeObject.category))];

console.log(`Total Jurisdictions: ${jurisdictions.length}`);
console.log(`Total Domains: ${domains.length}`);
console.log('Domains:', domains.join(', '));
console.log('\n');

// Create a matrix of jurisdiction-domain combinations
const jurisdictionDomainMatrix = {};

jurisdictions.forEach(jurisdiction => {
  jurisdictionDomainMatrix[jurisdiction] = {};
  domains.forEach(domain => {
    jurisdictionDomainMatrix[jurisdiction][domain] = 0;
  });
});

// Count rules for each jurisdiction-domain combination
dslRules.forEach(rule => {
  const jurisdiction = rule.knowledgeObject.jurisdiction;
  const domain = rule.knowledgeObject.category;
  jurisdictionDomainMatrix[jurisdiction][domain]++;
});

// Find missing combinations (0 rules)
const missingCombinations = [];
const lowCoverageCombinations = []; // Less than 2 rules

Object.entries(jurisdictionDomainMatrix).forEach(([jurisdiction, domains]) => {
  Object.entries(domains).forEach(([domain, count]) => {
    if (count === 0) {
      missingCombinations.push({ jurisdiction, domain, count });
    } else if (count < 2) {
      lowCoverageCombinations.push({ jurisdiction, domain, count });
    }
  });
});

console.log('MISSING COMBINATIONS (0 rules):');
console.log('='.repeat(50));
missingCombinations.forEach(({ jurisdiction, domain }) => {
  console.log(`- ${jurisdiction}: ${domain}`);
});

console.log(`\nTotal Missing Combinations: ${missingCombinations.length}`);

console.log('\nLOW COVERAGE COMBINATIONS (< 2 rules):');
console.log('='.repeat(50));
lowCoverageCombinations.forEach(({ jurisdiction, domain, count }) => {
  console.log(`- ${jurisdiction}: ${domain} (${count} rule${count !== 1 ? 's' : ''})`);
});

console.log(`\nTotal Low Coverage Combinations: ${lowCoverageCombinations.length}`);

// Summary statistics
const totalPossible = jurisdictions.length * domains.length;
const existingCombinations = totalPossible - missingCombinations.length;
const coveragePercentage = (existingCombinations / totalPossible * 100).toFixed(1);

console.log('\nSUMMARY:');
console.log('='.repeat(50));
console.log(`Total Possible Combinations: ${totalPossible}`);
console.log(`Existing Combinations: ${existingCombinations}`);
console.log(`Missing Combinations: ${missingCombinations.length}`);
console.log(`Coverage: ${coveragePercentage}%`);

// Save missing combinations to a file for future reference
const missingData = {
  analysisDate: new Date().toISOString(),
  totalJurisdictions: jurisdictions.length,
  totalDomains: domains.length,
  jurisdictions,
  domains,
  missingCombinations,
  lowCoverageCombinations,
  summary: {
    totalPossible,
    existingCombinations,
    missingCombinations: missingCombinations.length,
    coveragePercentage
  }
};

fs.writeFileSync('missing-domain-jurisdiction-combinations.json', JSON.stringify(missingData, null, 2));

console.log('\nMissing combinations data saved to: missing-domain-jurisdiction-combinations.json');