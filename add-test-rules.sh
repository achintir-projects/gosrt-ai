#!/bin/bash

# Simple test script to add 5 DSL rules

echo "Adding 5 test DSL rules..."

# Create 5 simple rules
cat > /tmp/test_rules.txt << 'EOF'
,
  {
    id: "dsl-016",
    name: "Test Rule 16 - DSL Rule",
    description: "Test rule 16",
    code: `@def-compliance-threshold = 10000 USD
RULE "Test_16":
  WHEN entity.is_test == true
  THEN REQUIRE entity.comply()`,
    language: "DSL",
    version: "1.0",
    status: "ACTIVE",
    compiledAt: "2025-06-23T10:00:00Z",
    knowledgeObjectId: "KO-TEST_v1",
    knowledgeObject: {
      id: "KO-TEST_v1",
      name: "Test Regulation",
      jurisdiction: "United States",
      category: "Test",
      type: "Regulation",
      source: "Test",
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
        name: "Test Bundle",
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
  },
  {
    id: "dsl-017",
    name: "Test Rule 17 - DSL Rule",
    description: "Test rule 17",
    code: `@def-compliance-threshold = 10000 USD
RULE "Test_17":
  WHEN entity.is_test == true
  THEN REQUIRE entity.comply()`,
    language: "DSL",
    version: "1.0",
    status: "ACTIVE",
    compiledAt: "2025-06-23T10:00:00Z",
    knowledgeObjectId: "KO-TEST_v1",
    knowledgeObject: {
      id: "KO-TEST_v1",
      name: "Test Regulation",
      jurisdiction: "Canada",
      category: "Test",
      type: "Regulation",
      source: "Test",
      version: "2025.1",
      status: "validated",
      createdAt: "2025-06-23",
      updatedAt: "2025-06-23T10:00:00Z"
    },
    ruleVersions: [
      {
        id: "dsl-017-v1",
        version: "1.0",
        code: "Initial version",
        status: "ACTIVE",
        isActive: true
      }
    ],
    decisionBundles: [
      {
        id: "bundle-017",
        name: "Test Bundle",
        status: "ACTIVE",
        confidence: 0.95,
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    certifications: [
      {
        id: "cert-017",
        level: "T1",
        status: "VERIFIED",
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    createdAt: "2025-06-23T10:00:00Z",
    updatedAt: "2025-06-23T10:00:00Z"
  },
  {
    id: "dsl-018",
    name: "Test Rule 18 - DSL Rule",
    description: "Test rule 18",
    code: `@def-compliance-threshold = 10000 USD
RULE "Test_18":
  WHEN entity.is_test == true
  THEN REQUIRE entity.comply()`,
    language: "DSL",
    version: "1.0",
    status: "ACTIVE",
    compiledAt: "2025-06-23T10:00:00Z",
    knowledgeObjectId: "KO-TEST_v1",
    knowledgeObject: {
      id: "KO-TEST_v1",
      name: "Test Regulation",
      jurisdiction: "United Kingdom",
      category: "Test",
      type: "Regulation",
      source: "Test",
      version: "2025.1",
      status: "validated",
      createdAt: "2025-06-23",
      updatedAt: "2025-06-23T10:00:00Z"
    },
    ruleVersions: [
      {
        id: "dsl-018-v1",
        version: "1.0",
        code: "Initial version",
        status: "ACTIVE",
        isActive: true
      }
    ],
    decisionBundles: [
      {
        id: "bundle-018",
        name: "Test Bundle",
        status: "ACTIVE",
        confidence: 0.95,
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    certifications: [
      {
        id: "cert-018",
        level: "T1",
        status: "VERIFIED",
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    createdAt: "2025-06-23T10:00:00Z",
    updatedAt: "2025-06-23T10:00:00Z"
  },
  {
    id: "dsl-019",
    name: "Test Rule 19 - DSL Rule",
    description: "Test rule 19",
    code: `@def-compliance-threshold = 10000 USD
RULE "Test_19":
  WHEN entity.is_test == true
  THEN REQUIRE entity.comply()`,
    language: "DSL",
    version: "1.0",
    status: "ACTIVE",
    compiledAt: "2025-06-23T10:00:00Z",
    knowledgeObjectId: "KO-TEST_v1",
    knowledgeObject: {
      id: "KO-TEST_v1",
      name: "Test Regulation",
      jurisdiction: "Germany",
      category: "Test",
      type: "Regulation",
      source: "Test",
      version: "2025.1",
      status: "validated",
      createdAt: "2025-06-23",
      updatedAt: "2025-06-23T10:00:00Z"
    },
    ruleVersions: [
      {
        id: "dsl-019-v1",
        version: "1.0",
        code: "Initial version",
        status: "ACTIVE",
        isActive: true
      }
    ],
    decisionBundles: [
      {
        id: "bundle-019",
        name: "Test Bundle",
        status: "ACTIVE",
        confidence: 0.95,
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    certifications: [
      {
        id: "cert-019",
        level: "T1",
        status: "VERIFIED",
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    createdAt: "2025-06-23T10:00:00Z",
    updatedAt: "2025-06-23T10:00:00Z"
  },
  {
    id: "dsl-020",
    name: "Test Rule 20 - DSL Rule",
    description: "Test rule 20",
    code: `@def-compliance-threshold = 10000 USD
RULE "Test_20":
  WHEN entity.is_test == true
  THEN REQUIRE entity.comply()`,
    language: "DSL",
    version: "1.0",
    status: "ACTIVE",
    compiledAt: "2025-06-23T10:00:00Z",
    knowledgeObjectId: "KO-TEST_v1",
    knowledgeObject: {
      id: "KO-TEST_v1",
      name: "Test Regulation",
      jurisdiction: "Singapore",
      category: "Test",
      type: "Regulation",
      source: "Test",
      version: "2025.1",
      status: "validated",
      createdAt: "2025-06-23",
      updatedAt: "2025-06-23T10:00:00Z"
    },
    ruleVersions: [
      {
        id: "dsl-020-v1",
        version: "1.0",
        code: "Initial version",
        status: "ACTIVE",
        isActive: true
      }
    ],
    decisionBundles: [
      {
        id: "bundle-020",
        name: "Test Bundle",
        status: "ACTIVE",
        confidence: 0.95,
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    certifications: [
      {
        id: "cert-020",
        level: "T1",
        status: "VERIFIED",
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    createdAt: "2025-06-23T10:00:00Z",
    updatedAt: "2025-06-23T10:00:00Z"
  }
EOF

# Insert the test rules
end_line=$(grep -n "^  }$" /home/z/my-project/app/api/dsl-rules/route.ts | tail -1 | cut -d: -f1)
sed -i "${end_line}r /tmp/test_rules.txt" /home/z/my-project/app/api/dsl-rules/route.ts

echo "Added 5 test rules"

# Count and check
current_count=$(grep -c "id: \"dsl-" /home/z/my-project/app/api/dsl-rules/route.ts)
echo "Current DSL rules count: $current_count"

if npm run lint; then
  echo "✅ Test rules added successfully"
else
  echo "❌ Test rules failed lint check"
fi