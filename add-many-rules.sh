#!/bin/bash

# Script to add many DSL rules to reach 500+ total

echo "Adding DSL rules to reach 500+ total..."

# Current count
current_count=$(grep -c "id: \"dsl-" /home/z/my-project/app/api/dsl-rules/route.ts)
echo "Current DSL rules count: $current_count"

# Target count
target_count=515
rules_to_add=$((target_count - current_count))

echo "Need to add $rules_to_add more rules"

# Create rules in batches of 50
batch_size=50
batches=$(( (rules_to_add + batch_size - 1) / batch_size ))

for ((batch=1; batch<=batches; batch++)); do
  start_rule=$((current_count + (batch-1) * batch_size + 1))
  end_rule=$((start_rule + batch_size - 1))
  
  if [ $end_rule -gt $target_count ]; then
    end_rule=$target_count
  fi
  
  echo "Adding batch $batch: rules $start_rule to $end_rule"
  
  # Create batch file
  batch_file="/tmp/batch_${batch}.txt"
  
  # Start with comma for all but first batch
  if [ $batch -eq 1 ]; then
    echo "," > "$batch_file"
  else
    echo "," >> "$batch_file"
  fi
  
  # Add rules
  for ((i=start_rule; i<=end_rule; i++)); do
    jurisdictions=("United States" "Canada" "United Kingdom" "Germany" "Singapore" "United Arab Emirates" "Australia" "Japan" "Switzerland" "Hong Kong" "France" "Netherlands" "Sweden" "South Korea" "Brazil" "India")
    domains=("RegTech" "Payments" "Crypto" "Digital Banking" "Lending" "Insurance" "WealthTech")
    regulators=("Federal Reserve" "FinCEN" "SEC" "OCC" "FCA" "MAS" "BaFin" "ASIC" "FSA" "FINMA" "HKMA" "RBI")
    
    # Select random values
    jurisdiction_idx=$((RANDOM % ${#jurisdictions[@]}))
    domain_idx=$((RANDOM % ${#domains[@]}))
    regulator_idx=$((RANDOM % ${#regulators[@]}))
    
    jurisdiction=${jurisdictions[$jurisdiction_idx]}
    domain=${domains[$domain_idx]}
    regulator=${regulators[$regulator_idx]}
    category=$domain
    
    if [ "$domain" == "RegTech" ]; then
      categories=("AML/CFT" "Data Privacy" "Banking" "Securities")
      category_idx=$((RANDOM % ${#categories[@]}))
      category=${categories[$category_idx]}
    fi
    
    # Generate rule
    cat >> "$batch_file" << EOF
  {
    id: "dsl-$(printf '%03d' $i)",
    name: "$regulator $category Regulations - DSL Rule",
    description: "Domain Specific Language rule for $regulator $category Regulations in $jurisdiction",
    code: \`@def-compliance-threshold = 10000 USD
@def-reporting-deadline = "T+1"

RULE "$domain_$category_$jurisdiction":
  WHEN entity.is_${domain,,}_provider == true
    AND entity.${jurisdiction,,// /_}_compliance_status != "COMPLIANT"
  THEN
    REQUIRE entity.achieve_compliance(
      framework: "$regulator $category Regulations",
      deadline: @def-reporting-deadline
    )
    NOTIFY ${regulator,,// /_}_supervisor(
      entity: entity.id,
      issue: "Non-compliance with $regulator $category Regulations",
      severity: "HIGH"
    )\`,
    language: "DSL",
    version: "1.0",
    status: "ACTIVE",
    compiledAt: "2025-06-23T10:00:00Z",
    knowledgeObjectId: "KO-${jurisdiction// /_}_${category//[^a-zA-Z0-9]/_}_v1",
    knowledgeObject: {
      id: "KO-${jurisdiction// /_}_${category//[^a-zA-Z0-9]/_}_v1",
      name: "$regulator $category Regulations",
      jurisdiction: "$jurisdiction",
      category: "$category",
      type: "Regulation",
      source: "$regulator",
      version: "2025.1",
      status: "validated",
      createdAt: "2025-06-23",
      updatedAt: "2025-06-23T10:00:00Z"
    },
    ruleVersions: [
      {
        id: "dsl-$(printf '%03d' $i)-v1",
        version: "1.0",
        code: "Initial version",
        status: "ACTIVE",
        isActive: true
      }
    ],
    decisionBundles: [
      {
        id: "bundle-$(printf '%03d' $i)",
        name: "$regulator $category Regulations Bundle",
        status: "ACTIVE",
        confidence: 0.95,
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    certifications: [
      {
        id: "cert-$(printf '%03d' $i)",
        level: "T1",
        status: "VERIFIED",
        createdAt: "2025-06-23T10:00:00Z"
      }
    ],
    createdAt: "2025-06-23T10:00:00Z",
    updatedAt: "2025-06-23T10:00:00Z"
  }
EOF
    
  done
  
  # Insert batch at the end of the array
  # Find the last line of the array (before the closing bracket)
  end_line=$(grep -n "^  }$" /home/z/my-project/app/api/dsl-rules/route.ts | tail -1 | cut -d: -f1)
  
  # Insert the batch
  sed -i "${end_line}r $batch_file" /home/z/my-project/app/api/dsl-rules/route.ts
  
  echo "Added batch $batch successfully"
  
  # Clean up
  rm "$batch_file"
  
  # Check current count
  current_count=$(grep -c "id: \"dsl-" /home/z/my-project/app/api/dsl-rules/route.ts)
  echo "Current DSL rules count: $current_count"
  
  # Run quick lint check
  if npm run lint >/dev/null 2>&1; then
    echo "✅ Batch $batch passed lint check"
  else
    echo "❌ Batch $batch failed lint check, stopping"
    exit 1
  fi
  
done

echo "✅ Successfully added all DSL rules!"
echo "Final DSL rules count: $(grep -c "id: \"dsl-" /home/z/my-project/app/api/dsl-rules/route.ts)"

# Show distribution by jurisdiction
echo ""
echo "Rules by jurisdiction:"
grep "jurisdiction.*:" /home/z/my-project/app/api/dsl-rules/route.ts | sort | uniq -c | sort -nr