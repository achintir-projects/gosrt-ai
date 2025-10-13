# GOSRT AI Standard Examples

This directory contains practical examples demonstrating how to implement and use the GOSRT AI Standard. Each example is designed to help you understand different aspects of the standard and provide a starting point for your own implementations.

## Example Structure

```
examples/
├── README.md                    # This file
├── basic-aml/                  # Basic AML compliance example
│   ├── README.md
│   ├── dsl-rule.js
│   ├── decision-bundle.json
│   └── verification.js
├── cross-border-payments/      # Cross-border payments compliance
│   ├── README.md
│   ├── dsl-rule.js
│   ├── decision-bundle.json
│   └── verification.js
├── esg-compliance/            # ESG/green loan compliance
│   ├── README.md
│   ├── dsl-rule.js
│   ├── decision-bundle.json
│   └── verification.js
├── hipaa-compliance/           # HIPAA/healthcare compliance
│   ├── README.md
│   ├── dsl-rule.js
│   ├── decision-bundle.json
│   └── verification.js
├── zk-proofs/                  # Zero-knowledge proof examples
│   ├── README.md
│   ├── circuit.js
│   ├── proof-generation.js
│   └── proof-verification.js
├── federated-risk/             # Federated risk exchange examples
│   ├── README.md
│   ├── signal-generation.js
│   ├── signal-aggregation.js
│   └── risk-intelligence.js
└── integration/                # Integration examples
    ├── README.md
    ├── nodejs-integration.js
    ├── python-integration.py
    └── java-integration.java
```

## Getting Started

Each example directory contains:
- **README.md**: Detailed explanation of the example
- **Source Code**: Implementation files in various formats
- **Sample Data**: Example decision bundles and test data
- **Verification**: Code to verify the implementation

### Prerequisites

- Node.js 16+ or Python 3.8+ or Java 11+
- Basic understanding of regulatory compliance concepts
- Familiarity with JSON and basic programming concepts

### Running Examples

#### JavaScript/Node.js Examples
```bash
cd examples/basic-aml
npm install
node dsl-rule.js
```

#### Python Examples
```bash
cd examples/integration
python python-integration.py
```

#### Java Examples
```bash
cd examples/integration
javac java-integration.java
java JavaIntegration
```

## Example Categories

### 1. Basic Compliance Examples
- **basic-aml**: Simple AML transaction monitoring
- **cross-border-payments**: PSD2 and cross-border payment rules
- **esg-compliance**: EU Taxonomy and green loan certification
- **hipaa-compliance**: Healthcare data and PHI compliance

### 2. Advanced Technical Examples
- **zk-proofs**: Zero-knowledge proof generation and verification
- **federated-risk**: Risk signal generation and federation
- **cryptographic-signing**: Digital signature implementation
- **regulatory-sandbox**: Regulatory sandbox testing

### 3. Integration Examples
- **nodejs-integration**: Node.js SDK integration
- **python-integration**: Python SDK integration
- **java-integration**: Java SDK integration
- **api-integration**: REST API integration examples

### 4. Real-World Use Cases
- **banking-implementation**: Full banking implementation example
- **fintech-startup**: Fintech company implementation
- **regulator-portal**: Regulatory authority portal
- **compliance-dashboard**: Compliance monitoring dashboard

## Learning Path

### 1. Start with Basic Examples
1. **basic-aml**: Learn fundamental DSL syntax and decision bundles
2. **cross-border-payments**: Understand multi-jurisdiction compliance
3. **esg-compliance**: Explore ESG and sustainability compliance

### 2. Move to Advanced Examples
1. **zk-proofs**: Understand privacy-preserving compliance
2. **federated-risk**: Learn about risk intelligence sharing
3. **cryptographic-signing**: Master digital signatures

### 3. Try Integration Examples
1. **nodejs-integration**: Implement with Node.js
2. **python-integration**: Implement with Python
3. **java-integration**: Implement with Java

### 4. Explore Real-World Use Cases
1. **banking-implementation**: See complete banking implementation
2. **regulator-portal**: Understand regulator perspective
3. **compliance-dashboard**: Build monitoring solutions

## Contributing Examples

We welcome contributions of new examples! Please see our [Contributing Guidelines](../CONTRIBUTING.md) for information on how to contribute.

### Example Contribution Guidelines

1. **Create a New Directory**: Add your example in the appropriate category
2. **Include README**: Document the purpose and usage of your example
3. **Provide Source Code**: Include well-commented, working code
4. **Add Test Data**: Include sample data and decision bundles
5. **Ensure Quality**: Test your example thoroughly

### Example Template

```markdown
# Example Name

## Overview
[Brief description of what this example demonstrates]

## Regulatory Context
[Explain the regulatory requirements this example addresses]

## Implementation Details
[Describe the technical implementation]

## Files
- `filename.js`: [Description]
- `data.json`: [Description]
- `README.md`: [Description]

## Running the Example
[Instructions for running the example]

## Expected Output
[What the example should produce]

## Customization
[How to customize the example for different use cases]
```

## Support

If you need help with any example:
1. Check the example's README for specific instructions
2. Review the main [documentation](../)
3. Ask questions in our [Discord community](https://discord.gg/gosrt-ai)
4. Open an issue on [GitHub](https://github.com/gosrt-ai-standard/gosrt-ai-standard/issues)

## License

All examples are licensed under the Apache 2.0 License. See [LICENSE](../LICENSE.md) for details.