# GOSRT AI Standard: Compliance DSL

## Overview

The GOSRT Compliance Domain-Specific Language (DSL) is a declarative language designed for expressing regulatory rules and compliance logic in a machine-readable, human-understandable format. It enables financial institutions, regulators, and compliance professionals to translate complex regulations into executable rules.

## Language Philosophy

- **Declarative**: Focus on "what" rather than "how"
- **Human-Readable**: Designed to be understood by compliance professionals
- **Machine-Executable**: Can be compiled and executed by compliance engines
- **Regulator-Friendly**: Aligns with regulatory language and concepts
- **Extensible**: Supports custom functions and domain-specific extensions

## Syntax Reference

### 1. Basic Structure

```gosrt
RULE <rule_name>
WHEN <condition>
THEN <action>
[EXPLANATION <explanation>]
[METADATA <metadata>]
```

**Example:**
```gosrt
RULE "High Value Transaction Alert"
WHEN transaction.amount > 10000 AND transaction.country NOT IN ['US', 'CA', 'EU']
THEN FLAG as "suspicious"
EXPLANATION "Transaction flagged due to high value and cross-border nature"
METADATA {
  "regulation": "FATF Recommendation 10",
  "severity": "high",
  "category": "aml"
}
```

### 2. Keywords and Operators

#### Reserved Keywords
- `RULE`, `WHEN`, `THEN`, `EXPLANATION`, `METADATA`
- `IF`, `ELSE`, `ELSEIF`
- `AND`, `OR`, `NOT`
- `IN`, `NOT IN`
- `FLAG`, `ALLOW`, `BLOCK`, `REQUIRE`, `CERTIFY`
- `WITH`, `AS`, `FOR`
- `TRUE`, `FALSE`, `NULL`

#### Comparison Operators
- `=` (equals)
- `!=` (not equals)
- `>` (greater than)
- `>=` (greater than or equal)
- `<` (less than)
- `<=` (less than or equal)

#### Logical Operators
- `AND` (logical and)
- `OR` (logical or)
- `NOT` (logical not)

#### Membership Operators
- `IN` (membership in list/set)
- `NOT IN` (not membership in list/set)

### 3. Data Types

#### Primitive Types
```gosrt
// Numbers
transaction.amount > 10000

// Strings
transaction.country = "US"

// Booleans
transaction.is_suspicious = TRUE

// Dates
transaction.date > "2024-01-01"

// Lists
transaction.country IN ['US', 'CA', 'EU']
```

#### Complex Types
```gosrt
// Objects
customer.risk_score > 0.8

// Arrays
transaction.tags CONTAINS "high_value"

// Nested Objects
customer.address.country = "US"
```

### 4. Conditions

#### Simple Conditions
```gosrt
WHEN transaction.amount > 10000
WHEN customer.risk_level = "high"
WHEN transaction.is_cross_border = TRUE
```

#### Compound Conditions
```gosrt
WHEN transaction.amount > 10000 AND customer.risk_level = "high"
WHEN transaction.country NOT IN ['US', 'CA'] OR transaction.is_cross_border = TRUE
WHEN (transaction.amount > 50000 AND customer.is_pep) OR (transaction.amount > 100000)
```

#### Nested Conditions
```gosrt
WHEN transaction.amount > 10000 AND 
      (customer.risk_level = "high" OR customer.is_pep = TRUE) AND
      transaction.country NOT IN ['US', 'CA']
```

### 5. Actions

#### FLAG Action
```gosrt
THEN FLAG as "suspicious"
THEN FLAG as "review_required" WITH priority "high"
THEN FLAG as "potential_fraud" WITH confidence 0.95
```

#### ALLOW/BLOCK Actions
```gosrt
THEN ALLOW transaction
THEN BLOCK transaction WITH reason "sanctions_violation"
```

#### REQUIRE Action
```gosrt
THEN REQUIRE "additional_verification"
THEN REQUIRE "customer_consent" WITH deadline "24h"
```

#### CERTIFY Action
```gosrt
THEN CERTIFY as "compliant"
THEN CERTIFY as "green_loan" WITH standard "EU_Taxonomy"
```

#### Multi-Actions
```gosrt
THEN FLAG as "review_required" AND REQUIRE "additional_documents"
THEN ALLOW transaction WITH conditions "monitoring_90_days"
```

### 6. Functions

#### Built-in Functions
```gosrt
// Mathematical functions
WHEN ABS(transaction.amount - customer.avg_amount) > customer.avg_amount * 0.5

// String functions
WHEN UPPER(transaction.description) CONTAINS "URGENT"

// Date functions
WHEN DAYS_SINCE(customer.last_transaction) > 90

// List functions
WHEN COUNT(customer.related_accounts) > 5

// Risk functions
WHEN RISK_SCORE(customer, transaction) > 0.8
```

#### Custom Functions
```gosrt
// Define custom function
FUNCTION calculate_risk_score(customer, transaction) {
  base_score = customer.base_risk_score
  amount_factor = MIN(transaction.amount / 10000, 1.0)
  country_factor = COUNTRY_RISK(transaction.country)
  RETURN base_score * amount_factor * country_factor
}

// Use custom function
WHEN calculate_risk_score(customer, transaction) > 0.7
```

### 7. Variables and Assignment

```gosrt
// Variable assignment
LET high_value_threshold = 10000
LET risky_countries = ['IR', 'KP', 'SY']

// Using variables
WHEN transaction.amount > high_value_threshold AND 
      transaction.country IN risky_countries
```

### 8. Comments

```gosrt
// Single line comment
RULE "High Value Transaction Alert"
  /*
    Multi-line comment
    This rule flags transactions over $10,000
    from high-risk jurisdictions
  */
  WHEN transaction.amount > 10000 AND
        transaction.country IN ['IR', 'KP', 'SY']
  THEN FLAG as "suspicious"
```

### 9. Rule Chaining

```gosrt
RULE "Initial Screening"
WHEN transaction.amount > 10000
THEN FLAG as "high_value" AND SET transaction.needs_review = TRUE

RULE "Enhanced Review"
WHEN transaction.needs_review = TRUE AND customer.risk_level = "high"
THEN REQUIRE "enhanced_diligence"
```

### 10. Time-Based Rules

```gosrt
// Relative time
WHEN transaction.timestamp > NOW() - 1h
WHEN customer.created_at < NOW() - 30d

// Specific time ranges
WHEN transaction.timestamp BETWEEN "2024-01-01" AND "2024-12-31"
WHEN transaction.timeOfDay BETWEEN "09:00" AND "17:00"
```

## Rule Examples

### 1. FATF AML Rule

```gosrt
RULE "FATF Recommendation 10 - Customer Due Diligence"
WHEN transaction.amount > 10000 AND
      (customer.is_new = TRUE OR customer.risk_level = "high")
THEN REQUIRE "customer_identification" AND
      FLAG as "cdd_required"
EXPLANATION "Transactions over $10,000 require customer due diligence per FATF Recommendation 10"
METADATA {
  "regulation": "FATF Recommendation 10",
  "category": "aml",
  "severity": "medium",
  "jurisdiction": "global"
}
```

### 2. PSD2 Payment Services Rule

```gosrt
RULE "PSD2 Strong Customer Authentication"
WHEN transaction.amount > 50000 OR
      transaction.is_cross_border = TRUE OR
      transaction.is_high_risk = TRUE
THEN REQUIRE "sca" AND
      FLAG as "sca_required"
EXPLANATION "PSD2 requires Strong Customer Authentication for high-value, cross-border, or high-risk transactions"
METADATA {
  "regulation": "PSD2",
  "category": "payments",
  "severity": "high",
  "jurisdiction": "EU"
}
```

### 3. GDPR Data Processing Rule

```gosrt
RULE "GDPR Lawful Basis for Processing"
WHEN request.contains_personal_data = TRUE AND
      request.has_consent = FALSE AND
      request.purpose NOT IN ["contract_performance", "legal_obligation"]
THEN BLOCK request WITH reason "missing_lawful_basis"
EXPLANATION "GDPR requires lawful basis for processing personal data"
METADATA {
  "regulation": "GDPR Article 6",
  "category": "privacy",
  "severity": "critical",
  "jurisdiction": "EU"
}
```

### 4. ESG Green Loan Rule

```gosrt
RULE "EU Taxonomy Green Loan Eligibility"
WHEN loan.purpose IN ["renewable_energy", "energy_efficiency", "sustainable_transportation"] AND
      loan.carbon_intensity < 100 AND
      loan.do_no_significant_harm = TRUE
THEN CERTIFY as "green_loan" WITH standard "EU_Taxonomy"
EXPLANATION "Loan qualifies as green under EU Taxonomy for sustainable activities"
METADATA {
  "regulation": "EU Taxonomy Regulation",
  "category": "esg",
  "severity": "medium",
  "jurisdiction": "EU"
}
```

### 5. Sanctions Screening Rule

```gosrt
RULE "OFAC Sanctions Screening"
WHEN customer.country IN ['IR', 'KP', 'SY', 'CU'] OR
      customer.name IN sanctions_list OR
      customer.address.country IN sanctions_countries
THEN BLOCK transaction WITH reason "sanctions_violation"
EXPLANATION "Transaction blocked due to OFAC sanctions compliance"
METADATA {
  "regulation": "OFAC Sanctions",
  "category": "sanctions",
  "severity": "critical",
  "jurisdiction": "US"
}
```

## Advanced Features

### 1. Context-Aware Rules

```gosrt
RULE "Context-Aware Risk Assessment"
WHEN transaction.amount > customer.avg_amount * 2 AND
      transaction.frequency > customer.avg_frequency * 1.5 AND
      transaction.new_counterparty = TRUE
THEN FLAG as "behavioral_anomaly"
EXPLANATION "Transaction deviates from customer's normal behavior patterns"
```

### 2. Probabilistic Rules

```gosrt
RULE "Probabilistic Fraud Detection"
WHEN PROBABILITY(transaction.is_fraud) > 0.8 AND
      CONFIDENCE(transaction.fraud_score) > 0.9
THEN BLOCK transaction WITH reason "high_fraud_probability"
EXPLANATION "Transaction blocked due to high probability of fraud"
```

### 3. Machine Learning Integration

```gosrt
RULE "ML-Enhanced Risk Assessment"
WHEN ML_PREDICT("risk_model", customer, transaction) > 0.7 AND
      EXPLAINABLE_AI(transaction).confidence > 0.8
THEN FLAG as "ml_high_risk"
EXPLANATION "ML model indicates high risk with explainable confidence"
```

### 4. Cross-Jurisdiction Rules

```gosrt
RULE "Cross-Jurisdiction Compliance"
WHEN transaction.origin_country = "US" AND
      transaction.destination_country = "EU" AND
      (transaction.amount > 10000 OR transaction.contains_personal_data = TRUE)
THEN REQUIRE "both_jurisdictions_compliance"
EXPLANATION "Transaction requires compliance with both US and EU regulations"
```

## Error Handling and Validation

### 1. Syntax Errors

```gosrt
// Invalid syntax - missing THEN
RULE "Invalid Rule"
WHEN transaction.amount > 10000
FLAG as "suspicious"  // Error: Missing THEN keyword

// Valid syntax
RULE "Valid Rule"
WHEN transaction.amount > 10000
THEN FLAG as "suspicious"
```

### 2. Semantic Errors

```gosrt
// Invalid data type comparison
WHEN transaction.amount > "high"  // Error: Cannot compare number with string

// Valid comparison
WHEN transaction.amount > 10000
```

### 3. Validation Rules

```gosrt
// Rule must have WHEN clause
RULE "Invalid Rule"  // Error: Missing WHEN clause
THEN FLAG as "suspicious"

// Valid rule
RULE "Valid Rule"
WHEN transaction.amount > 10000
THEN FLAG as "suspicious"
```

## Compiler Notes

### 1. Compilation Process

1. **Lexical Analysis**: Tokenize the DSL code
2. **Syntax Analysis**: Parse tokens into AST (Abstract Syntax Tree)
3. **Semantic Analysis**: Validate types and references
4. **Optimization**: Optimize rule execution plan
5. **Code Generation**: Generate executable code

### 2. Optimization Techniques

- **Rule Indexing**: Index rules by jurisdiction and category
- **Condition Reordering**: Order conditions by selectivity
- **Caching**: Cache frequently accessed data
- **Parallel Execution**: Execute independent rules in parallel

### 3. Execution Models

#### Forward Chaining
```gosrt
// Rules trigger when conditions are met
RULE "High Value Alert"
WHEN transaction.amount > 10000
THEN FLAG as "high_value"

RULE "Enhanced Review"
WHEN transaction.high_value = TRUE AND customer.risk_level = "high"
THEN REQUIRE "enhanced_review"
```

#### Backward Chaining
```gosrt
// Rules are evaluated to prove a goal
GOAL: transaction.is_compliant = TRUE
RULE "AML Compliance"
WHEN transaction.amount <= 10000 OR transaction.has_aml_check = TRUE
THEN transaction.is_compliant = TRUE
```

## Best Practices

### 1. Rule Design

- **Atomicity**: Each rule should address a single compliance requirement
- **Clarity**: Use descriptive rule names and explanations
- **Modularity**: Break complex rules into smaller, reusable components
- **Consistency**: Use consistent naming conventions and structure

### 2. Performance

- **Selectivity**: Place most selective conditions first
- **Efficiency**: Avoid expensive operations in frequently evaluated rules
- **Caching**: Cache results of expensive computations
- **Indexing**: Ensure proper indexing of referenced data

### 3. Maintainability

- **Documentation**: Include clear explanations and metadata
- **Versioning**: Track rule versions and changes
- **Testing**: Implement comprehensive test cases
- **Monitoring**: Monitor rule execution and effectiveness

## Testing Framework

### 1. Unit Tests

```gosrt
// Test case definition
TEST "High Value Transaction Test"
  INPUT {
    transaction: { amount: 15000, country: "US" },
    customer: { risk_level: "medium" }
  }
  EXPECT FLAG "suspicious"
END TEST
```

### 2. Integration Tests

```gosrt
// Integration test scenario
SCENARIO "FATF Compliance Flow"
  RULES ["FATF Recommendation 10", "Customer Due Diligence"]
  INPUT {
    transaction: { amount: 15000, country: "NG" },
    customer: { is_new: TRUE, risk_level: "high" }
  }
  EXPECT {
    flags: ["high_value", "cdd_required"],
    requirements: ["customer_identification"],
    result: "review_required"
  }
END SCENARIO
```

## Extension Points

### 1. Custom Functions

```gosrt
// Define custom function
FUNCTION CUSTOM_RISK_ASSESSMENT(customer, transaction) {
  // Custom logic implementation
  RETURN risk_score
}

// Use in rules
WHEN CUSTOM_RISK_ASSESSMENT(customer, transaction) > 0.8
```

### 2. Domain-Specific Extensions

```gosrt
// Banking-specific extensions
WHEN transaction.is_wire_transfer = TRUE AND
      transaction.swift_code IN ["high_risk_swift_codes"]

// Healthcare-specific extensions
WHEN medical_record.contains_phi = TRUE AND
      request.purpose = "treatment"
```

### 3. Regulatory Extensions

```gosrt
// FATF-specific extensions
WHEN transaction.fatf_risk_category = "high"

// GDPR-specific extensions
WHEN request.gdpr_lawful_basis = "consent"
```

## Version Compatibility

- **v1.0**: Basic DSL syntax with core operators and functions
- **v1.1**: Added machine learning integration and probabilistic rules
- **v1.2**: Enhanced cross-jurisdiction support and context-aware rules

## Migration Guide

### From v1.0 to v1.1

```gosrt
// v1.0 syntax
WHEN transaction.amount > 10000
THEN FLAG as "suspicious"

// v1.1 syntax (enhanced)
WHEN transaction.amount > 10000 AND
      ML_PREDICT("risk_model", transaction) > 0.7
THEN FLAG as "suspicious" WITH confidence ML_PREDICT("risk_model", transaction)
```

## Future Enhancements

1. **Natural Language Processing**: Convert regulatory text to DSL automatically
2. **Visual Rule Editor**: Drag-and-drop interface for rule creation
3. **Real-time Rule Updates**: Hot-deployment of rule changes
4. **Cross-Platform Compatibility**: Execute rules across different compliance engines
5. **Advanced Analytics**: Rule performance metrics and optimization suggestions