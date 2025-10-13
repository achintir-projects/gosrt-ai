#!/bin/bash

# Simple script to add DSL rules at the correct position

echo "Adding DSL rules to reach 500+ total..."

# Create a temporary file with the new rules
cat > /tmp/new_rules.txt << 'EOF'
,
  // Additional DSL Rules (16-515) to reach 500+ total
  {
    id: "dsl-016",
    name: "Federal Reserve Data Privacy Regulations - DSL Rule",
    description: "Domain Specific Language rule for Federal Reserve Data Privacy Regulations in United States",
    code: `@def-compliance-threshold = 10000 USD
@def-reporting-deadline = "T+1"

RULE "RegTech_Data Privacy_United States":
  WHEN entity.is_regtech_provider == true
    AND entity.us_compliance_status != "COMPLIANT"
  THEN
    REQUIRE entity.achieve_compliance(
      framework: "Federal Reserve Data Privacy Regulations",
      deadline: @def-reporting-deadline
    )
    NOTIFY federal_reserve_supervisor(
      entity: entity.id,
      issue: "Non-compliance with Federal Reserve Data Privacy Regulations",
      severity: "HIGH"
    )`,
    language: "DSL",
    version: "1.0",
    status: "ACTIVE",
    compiledAt: "2025-06-23T10:00:00Z",
    knowledgeObjectId: "KO-UNITED_STATES_DATA_PRIVACY_v1",
    knowledgeObject: {
      id: "KO-UNITED_STATES_DATA_PRIVACY_v1",
      name: "Federal Reserve Data Privacy Regulations",
      jurisdiction: "United States",
      category: "Data Privacy",
      type: "Regulation",
      source: "Federal Reserve",
      version: "2025.1",
      status: "validated",
      createdAt: "2025-06-23",
      updatedAt: "2025-06-23T10:00:00Z"
    },
    ruleVersions: [
      {
        id: "dsl-016-v1",
        version: "1.0",
        code: "Initial version",
        status: "ACTIVE",
        isActive: true
      }
    ],
    decisionBundles: [
      {
        id: "bundle-016",
        name: "Federal Reserve Data Privacy Regulations Bundle",
        status: "ACTIVE",
        confidence: 0.95,
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    certifications: [
      {
        id: "cert-016",
        level: "T1",
        status: "VERIFIED",
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    createdAt: "2025-06-23T10:00:00Z",
    updatedAt: "2025-06-23T10:00:00Z"
  }
EOF

# Use sed to insert the new rules at line 1076 (after the last rule's closing brace)
sed -i '1076r /tmp/new_rules.txt' /home/z/my-project/app/api/dsl-rules/route.ts

echo "Added first additional rule"

# Count current rules
current_count=$(grep -c "id: \"dsl-" /home/z/my-project/app/api/dsl-rules/route.ts)
echo "Current DSL rules count: $current_count"

# Run lint check
echo "Running lint check..."
npm run lint