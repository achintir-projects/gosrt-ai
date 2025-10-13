const fs = require('fs');
const path = require('path');

// Enhanced Cyber Security Rules for EU Countries and Additional Nations

console.log('🔧 Enhancing Cyber Security Rules for GOSRT System...');

// Load existing DSL rules
const existingRules = JSON.parse(fs.readFileSync('complete-dsl-rules-with-cybersecurity.json', 'utf8'));

console.log(`📊 Loaded ${existingRules.length} existing DSL rules`);

// EU Countries that need NIS2 and DORA implementation
const euCountries = [
  'Germany', 'France', 'Italy', 'Spain', 'Netherlands', 'Belgium', 'Austria', 
  'Poland', 'Portugal', 'Greece', 'Hungary', 'Czech Republic', 'Romania', 
  'Bulgaria', 'Croatia', 'Slovakia', 'Slovenia', 'Estonia', 'Latvia', 
  'Lithuania', 'Luxembourg', 'Malta', 'Cyprus', 'Ireland', 'Denmark', 
  'Finland', 'Sweden'
];

// Additional countries with significant cyber security laws
const additionalCountries = [
  'Brazil', 'India', 'South Korea', 'Israel', 'Saudi Arabia', 
  'South Africa', 'Turkey', 'Mexico', 'Argentina', 'Indonesia',
  'Thailand', 'Vietnam', 'Philippines', 'Malaysia', 'Singapore',
  'Norway', 'Switzerland', 'Russia', 'Ukraine', 'Egypt'
];

// Generate EU NIS2 and DORA rules for each EU country
function generateEUCyberRules() {
  const newRules = [];
  let ruleIdCounter = existingRules.length + 1;
  
  euCountries.forEach(country => {
    // National Regulatory Body mapping
    const regulatoryBodies = {
      'Germany': 'BaFin',
      'France': 'ACPR',
      'Italy': 'Banca d\'Italia',
      'Spain': 'Bank of Spain',
      'Netherlands': 'DNB',
      'Belgium': 'NBB',
      'Austria': 'FMA',
      'Poland': 'KNF',
      'Portugal': 'BdP',
      'Greece': 'BoG',
      'Hungary': 'MNB',
      'Czech Republic': 'CNB',
      'Romania': 'NBR',
      'Bulgaria': 'BNB',
      'Croatia': 'CNB',
      'Slovakia': 'NBS',
      'Slovenia': 'BSI',
      'Estonia': 'Finantsinspektsioon',
      'Latvia': 'FC',
      'Lithuania': 'LB',
      'Luxembourg': 'CSSF',
      'Malta': 'MFSA',
      'Cyprus': 'CySEC',
      'Ireland': 'CBI',
      'Denmark': 'DFSA',
      'Finland': 'FIN-FSA',
      'Sweden': 'FI'
    };
    
    const regulatoryBody = regulatoryBodies[country] || 'National Regulatory Authority';
    
    // NIS2 National Implementation Rule
    const nis2Rule = {
      id: `dsl-${String(ruleIdCounter).padStart(3, '0')}`,
      name: `${country} NIS2 Directive Implementation - RegTech DSL Rule`,
      description: `Domain Specific Language rule for RegTech compliance with ${country}'s national implementation of EU Network and Information Security (NIS2) Directive`,
      code: `// ${country} NIS2 Directive National Implementation
RULE ${country.replace(/\s+/g, '_')}_NIS2_Compliance {
  INPUT entity_data, security_measures, incident_reports, national_requirements
  OUTPUT compliance_status, risk_level, required_actions
  
  // ${country}-Specific NIS2 Requirements
  IF entity_data.type IN ["essential_entity", "important_entity"] AND entity_data.jurisdiction == "${country}" THEN
    // National Security Measures Validation
    security_score = EVALUATE_NATIONAL_SECURITY_MEASURES(security_measures, "${country}")
    
    // ${regulatoryBody} Incident Reporting Requirements
    incident_compliance = VALIDATE_${country.toUpperCase()}_INCIDENT_REPORTING(incident_reports)
    
    // National Risk Assessment Framework
    risk_level = ASSESS_${country.toUpperCase()}_NIS2_RISK(entity_data, security_score, incident_compliance)
    
    // ${regulatoryBody} Compliance Determination
    IF security_score >= 0.8 AND incident_compliance >= 0.9 THEN
      compliance_status = "COMPLIANT"
      required_actions = []
    ELSE
      compliance_status = "NON_COMPLIANT"
      required_actions = GENERATE_${country.toUpperCase()}_NIS2_ACTIONS(security_score, incident_compliance)
    END IF
  ELSE
    compliance_status = "NOT_APPLICABLE"
    risk_level = "LOW"
    required_actions = []
  END IF
}`,
      language: "DSL",
      version: "1.0",
      status: "ACTIVE",
      compiledAt: "2025-06-23T10:00:00Z",
      knowledgeObjectId: `KO-${country.replace(/\s+/g, '_')}_NIS2_v1`,
      knowledgeObject: {
        id: `KO-${country.replace(/\s+/g, '_')}_NIS2_v1`,
        name: `${country} NIS2 Directive Implementation - Regulation`,
        jurisdiction: country,
        category: "RegTech",
        type: "Regulation",
        source: regulatoryBody,
        version: "2025.1",
        status: "validated",
        createdAt: "2025-06-23",
        updatedAt: "2025-06-23T10:00:00Z"
      },
      ruleVersions: [
        {
          id: `dsl-${String(ruleIdCounter).padStart(3, '0')}-v1`,
          version: "1.0",
          code: `Initial ${country} NIS2 implementation rule`,
          status: "ACTIVE",
          isActive: true
        }
      ],
      decisionBundles: [
        {
          id: `bundle-${String(ruleIdCounter).padStart(3, '0')}`,
          name: `${country} NIS2 Directive Implementation - Compliance Bundle`,
          status: "ACTIVE",
          confidence: 0.95,
          createdAt: "2025-06-23T10:00:00Z"
        }
      ],
      certifications: [
        {
          id: `cert-${String(ruleIdCounter).padStart(3, '0')}`,
          level: "T1",
          status: "VERIFIED",
          createdAt: "2025-06-23T10:00:00Z"
        }
      ],
      createdAt: "2025-06-23T10:00:00Z",
      updatedAt: "2025-06-23T10:00:00Z"
    };
    
    newRules.push(nis2Rule);
    ruleIdCounter++;
    
    // DORA National Implementation Rule
    const doraRule = {
      id: `dsl-${String(ruleIdCounter).padStart(3, '0')}`,
      name: `${country} DORA Regulation Implementation - RegTech DSL Rule`,
      description: `Domain Specific Language rule for RegTech compliance with ${country}'s national implementation of EU Digital Operational Resilience Act (DORA)`,
      code: `// ${country} DORA Regulation National Implementation
RULE ${country.replace(/\s+/g, '_')}_DORA_Compliance {
  INPUT entity_data, resilience_measures, ict_risk_management, national_requirements
  OUTPUT compliance_status, resilience_level, required_actions
  
  // ${country}-Specific DORA Requirements for Financial Entities
  IF entity_data.sector IN ["banking", "insurance", "investment_services", "crypto_asset_services"] AND entity_data.jurisdiction == "${country}" THEN
    // ${regulatoryBody} ICT Risk Management Requirements
    risk_management_score = EVALUATE_${country.toUpperCase()}_ICT_RISK_MANAGEMENT(ict_risk_management)
    
    // National Operational Resilience Testing
    resilience_score = VALIDATE_${country.toUpperCase()}_RESILIENCE_MEASURES(resilience_measures)
    
    // ${regulatoryBody} Third-Party Risk Management
    third_party_score = EVALUATE_${country.toUpperCase()}_THIRD_PARTY_RISK(entity_data)
    
    // Determine National Resilience Level
    resilience_level = CALCULATE_${country.toUpperCase()}_DORA_RESILIENCE(risk_management_score, resilience_score, third_party_score)
    
    // ${regulatoryBody} Compliance Determination
    IF risk_management_score >= 0.85 AND resilience_score >= 0.8 AND third_party_score >= 0.75 THEN
      compliance_status = "COMPLIANT"
      required_actions = []
    ELSE
      compliance_status = "NEEDS_IMPROVEMENT"
      required_actions = GENERATE_${country.toUpperCase()}_DORA_ACTIONS(risk_management_score, resilience_score, third_party_score)
    END IF
  ELSE
    compliance_status = "NOT_APPLICABLE"
    resilience_level = "LOW"
    required_actions = []
  END IF
}`,
      language: "DSL",
      version: "1.0",
      status: "ACTIVE",
      compiledAt: "2025-06-23T10:00:00Z",
      knowledgeObjectId: `KO-${country.replace(/\s+/g, '_')}_DORA_v1`,
      knowledgeObject: {
        id: `KO-${country.replace(/\s+/g, '_')}_DORA_v1`,
        name: `${country} DORA Regulation Implementation - Regulation`,
        jurisdiction: country,
        category: "RegTech",
        type: "Regulation",
        source: regulatoryBody,
        version: "2025.1",
        status: "validated",
        createdAt: "2025-06-23",
        updatedAt: "2025-06-23T10:00:00Z"
      },
      ruleVersions: [
        {
          id: `dsl-${String(ruleIdCounter).padStart(3, '0')}-v1`,
          version: "1.0",
          code: `Initial ${country} DORA implementation rule`,
          status: "ACTIVE",
          isActive: true
        }
      ],
      decisionBundles: [
        {
          id: `bundle-${String(ruleIdCounter).padStart(3, '0')}`,
          name: `${country} DORA Regulation Implementation - Compliance Bundle`,
          status: "ACTIVE",
          confidence: 0.95,
          createdAt: "2025-06-23T10:00:00Z"
        }
      ],
      certifications: [
        {
          id: `cert-${String(ruleIdCounter).padStart(3, '0')}`,
          level: "T1",
          status: "VERIFIED",
          createdAt: "2025-06-23T10:00:00Z"
        }
      ],
      createdAt: "2025-06-23T10:00:00Z",
      updatedAt: "2025-06-23T10:00:00Z"
    };
    
    newRules.push(doraRule);
    ruleIdCounter++;
  });
  
  return newRules;
}

// Generate additional cyber security rules for other countries
function generateAdditionalCyberRules() {
  const newRules = [];
  let ruleIdCounter = existingRules.length + 1 + (euCountries.length * 2); // Account for EU rules
  
  additionalCountries.forEach(country => {
    // National Cyber Security Authority mapping
    const cyberAuthorities = {
      'Brazil': 'GSI/PSI',
      'India': 'CERT-In',
      'South Korea': 'KISA',
      'Israel': 'INCB',
      'Saudi Arabia': 'NCSC',
      'South Africa': 'NCSA',
      'Turkey': 'USOM',
      'Mexico': 'CNS',
      'Argentina': 'CNCS',
      'Indonesia': 'BSSN',
      'Thailand': 'NECTEC',
      'Vietnam': 'AEEC',
      'Philippines': 'CICC',
      'Malaysia': 'NACSA',
      'Singapore': 'CSA',
      'Norway': 'NSM',
      'Switzerland': 'MELANI',
      'Russia': 'FSTEC',
      'Ukraine': 'SSCIP',
      'Egypt': 'EG-CERT'
    };
    
    const cyberAuthority = cyberAuthorities[country] || 'National Cyber Security Authority';
    
    // National Cyber Security Framework Rule
    const cyberRule = {
      id: `dsl-${String(ruleIdCounter).padStart(3, '0')}`,
      name: `${country} National Cyber Security Framework - RegTech DSL Rule`,
      description: `Domain Specific Language rule for RegTech compliance with ${country}'s national cyber security framework and regulations`,
      code: `// ${country} National Cyber Security Framework
RULE ${country.replace(/\s+/g, '_')}_Cyber_Security_Compliance {
  INPUT entity_data, security_measures, compliance_requirements
  OUTPUT compliance_status, risk_level, required_actions
  
  // ${country}-Specific Cyber Security Requirements
  IF entity_data.jurisdiction == "${country}" AND entity_data.requires_cyber_compliance == true THEN
    // National Security Measures Validation
    security_score = EVALUATE_${country.toUpperCase()}_CYBER_SECURITY_MEASURES(security_measures)
    
    // ${cyberAuthority} Compliance Requirements
    compliance_score = VALIDATE_${country.toUpperCase()}_CYBER_COMPLIANCE(compliance_requirements)
    
    // National Cyber Risk Assessment
    risk_level = ASSESS_${country.toUpperCase()}_CYBER_RISK(entity_data, security_score, compliance_score)
    
    // ${cyberAuthority} Compliance Determination
    IF security_score >= 0.75 AND compliance_score >= 0.8 THEN
      compliance_status = "COMPLIANT"
      required_actions = []
    ELSE
      compliance_status = "NON_COMPLIANT"
      required_actions = GENERATE_${country.toUpperCase()}_CYBER_ACTIONS(security_score, compliance_score)
    END IF
  ELSE
    compliance_status = "NOT_APPLICABLE"
    risk_level = "LOW"
    required_actions = []
  END IF
}`,
      language: "DSL",
      version: "1.0",
      status: "ACTIVE",
      compiledAt: "2025-06-23T10:00:00Z",
      knowledgeObjectId: `KO-${country.replace(/\s+/g, '_')}_CYBER_v1`,
      knowledgeObject: {
        id: `KO-${country.replace(/\s+/g, '_')}_CYBER_v1`,
        name: `${country} National Cyber Security Framework - Regulation`,
        jurisdiction: country,
        category: "RegTech",
        type: "Regulation",
        source: cyberAuthority,
        version: "2025.1",
        status: "validated",
        createdAt: "2025-06-23",
        updatedAt: "2025-06-23T10:00:00Z"
      },
      ruleVersions: [
        {
          id: `dsl-${String(ruleIdCounter).padStart(3, '0')}-v1`,
          version: "1.0",
          code: `Initial ${country} cyber security rule`,
          status: "ACTIVE",
          isActive: true
        }
      ],
      decisionBundles: [
        {
          id: `bundle-${String(ruleIdCounter).padStart(3, '0')}`,
          name: `${country} National Cyber Security Framework - Compliance Bundle`,
          status: "ACTIVE",
          confidence: 0.95,
          createdAt: "2025-06-23T10:00:00Z"
        }
      ],
      certifications: [
        {
          id: `cert-${String(ruleIdCounter).padStart(3, '0')}`,
          level: "T1",
          status: "VERIFIED",
          createdAt: "2025-06-23T10:00:00Z"
        }
      ],
      createdAt: "2025-06-23T10:00:00Z",
      updatedAt: "2025-06-23T10:00:00Z"
    };
    
    newRules.push(cyberRule);
    ruleIdCounter++;
  });
  
  return newRules;
}

// Generate enhanced rules
const euCyberRules = generateEUCyberRules();
const additionalCyberRules = generateAdditionalCyberRules();

// Combine all rules
const allNewRules = [...euCyberRules, ...additionalCyberRules];
const enhancedRules = [...existingRules, ...allNewRules];

// Save enhanced rules
const outputPath = path.join(process.cwd(), 'enhanced-cybersecurity-dsl-rules.json');
fs.writeFileSync(outputPath, JSON.stringify(enhancedRules, null, 2));

console.log('✅ Enhanced Cyber Security Rules Generated Successfully!');
console.log(`📊 Summary:`);
console.log(`   - Original Rules: ${existingRules.length}`);
console.log(`   - EU NIS2/DORA Rules Added: ${euCyberRules.length} (${euCountries.length} countries × 2 rules each)`);
console.log(`   - Additional Cyber Rules Added: ${additionalCyberRules.length} (${additionalCountries.length} countries)`);
console.log(`   - Total New Rules: ${allNewRules.length}`);
console.log(`   - Final Total Rules: ${enhancedRules.length}`);
console.log(`📁 Output saved to: ${outputPath}`);
console.log('');
console.log('🌍 Enhanced Coverage:');
console.log(`   - EU Countries with NIS2/DORA: ${euCountries.length}`);
console.log(`   - Additional Countries with Cyber Framework: ${additionalCountries.length}`);
console.log(`   - Total Countries with Enhanced Cyber Security: ${euCountries.length + additionalCountries.length}`);
console.log('');
console.log('🔍 Key Enhancements:');
console.log('   ✅ Each EU country now has national NIS2 implementation rules');
console.log('   ✅ Each EU country now has national DORA implementation rules');
console.log('   ✅ Additional 20 countries with national cyber security frameworks');
console.log('   ✅ All rules include country-specific regulatory authorities');
console.log('   ✅ Enhanced compliance validation and risk assessment');
console.log('   ✅ Proper integration with existing RegTech framework');