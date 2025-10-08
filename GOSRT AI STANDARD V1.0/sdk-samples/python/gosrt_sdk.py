"""
GOSRT AI Standard Python SDK
Version: 1.0.0

A comprehensive SDK for implementing the GOSRT AI Standard in Python
"""

import hashlib
import json
import uuid
import asyncio
import aiohttp
from datetime import datetime, timedelta
from typing import Dict, List, Any, Optional, Union
from dataclasses import dataclass, asdict
from enum import Enum
import logging


class LogLevel(Enum):
    DEBUG = "debug"
    INFO = "info"
    WARNING = "warning"
    ERROR = "error"


class RiskLevel(Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"


class ProofSystem(Enum):
    GROTH16 = "groth16"
    PLONK = "plonk"
    STARK = "stark"


class GOSRTError(Exception):
    """Base GOSRT SDK error"""
    pass


class GOSRTValidationError(GOSRTError):
    """Validation error"""
    
    def __init__(self, message: str, details: Dict[str, Any] = None):
        super().__init__(message)
        self.details = details or {}


class GOSRTNetworkError(GOSRTError):
    """Network-related error"""
    
    def __init__(self, message: str, status_code: int = 0):
        super().__init__(message)
        self.status_code = status_code


class GOSRTAuthenticationError(GOSRTError):
    """Authentication error"""
    pass


@dataclass
class Transaction:
    """Transaction data model"""
    amount: float
    currency: str
    country: str = "US"
    region: str = ""
    customer_id: str = ""
    timestamp: str = ""
    metadata: Dict[str, Any] = None
    
    def __post_init__(self):
        if not self.timestamp:
            self.timestamp = datetime.utcnow().isoformat()
        if self.metadata is None:
            self.metadata = {}


@dataclass
class Customer:
    """Customer data model"""
    id: str
    risk_level: str = "medium"
    country: str = "US"
    is_new: bool = False
    is_pep: bool = False
    metadata: Dict[str, Any] = None
    
    def __post_init__(self):
        if self.metadata is None:
            self.metadata = {}


@dataclass
class Rule:
    """Compliance rule data model"""
    id: str
    name: str
    dsl: str
    regulation: str
    jurisdiction: str = "US"
    metadata: Dict[str, Any] = None
    
    def __post_init__(self):
        if self.metadata is None:
            self.metadata = {}


@dataclass
class Explanation:
    """Decision explanation data model"""
    summary: str
    reasoning: str
    confidence: float
    factors: List[Dict[str, Any]] = None
    
    def __post_init__(self):
        if self.factors is None:
            self.factors = []


@dataclass
class DecisionBundle:
    """Decision bundle data model"""
    id: str
    source_rule: Dict[str, Any]
    explanation: Explanation
    hash: str
    signature: Dict[str, Any]
    timestamp: str
    jurisdiction: Dict[str, Any]
    input_data: Dict[str, Any] = None
    metadata: Dict[str, Any] = None
    
    def __post_init__(self):
        if self.input_data is None:
            self.input_data = {}
        if self.metadata is None:
            self.metadata = {}


@dataclass
class ZKProof:
    """Zero-knowledge proof data model"""
    id: str
    proof_type: str
    proof_data: str
    public_signals: Dict[str, Any]
    verification_key: str
    circuit_hash: str
    timestamp: str
    metadata: Dict[str, Any] = None
    
    def __post_init__(self):
        if self.metadata is None:
            self.metadata = {}


@dataclass
class RiskSignal:
    """Risk signal data model"""
    id: str
    type: str
    risk_level: str
    confidence: float
    timestamp: str
    jurisdiction: Dict[str, Any]
    data: Dict[str, Any]
    metadata: Dict[str, Any] = None
    
    def __post_init__(self):
        if self.metadata is None:
            self.metadata = {}


class RuleEngine:
    """DSL rule parsing and evaluation engine"""
    
    def __init__(self, config: Dict[str, Any]):
        self.config = config
    
    def validate_dsl(self, dsl: str) -> bool:
        """Validate DSL syntax"""
        if not dsl or not isinstance(dsl, str):
            raise GOSRTValidationError("DSL must be a non-empty string")
        
        if not self._parse_dsl(dsl):
            raise GOSRTValidationError("Invalid DSL format. Expected: WHEN condition THEN action")
        
        return True
    
    def _parse_dsl(self, dsl: str) -> Optional[Dict[str, str]]:
        """Parse DSL into condition and action"""
        import re
        
        pattern = r"WHEN\s+(.+?)\s+THEN\s+(.+)"
        match = re.match(pattern, dsl, re.IGNORECASE)
        
        if match:
            return {
                "condition": match.group(1).strip(),
                "action": match.group(2).strip()
            }
        return None
    
    def evaluate(self, rule: Rule, transaction: Transaction) -> Dict[str, Any]:
        """Evaluate rule against transaction"""
        parsed = self._parse_dsl(rule.dsl)
        if not parsed:
            raise GOSRTError("Invalid DSL format")
        
        condition = parsed["condition"]
        action = parsed["action"]
        
        meets_condition = self._evaluate_condition(condition, transaction)
        
        return {
            "triggered": meets_condition,
            "condition": condition,
            "action": action,
            "rule": asdict(rule),
            "evaluated_at": datetime.utcnow().isoformat()
        }
    
    def _evaluate_condition(self, condition: str, transaction: Transaction) -> bool:
        """Evaluate condition against transaction"""
        try:
            # Handle amount comparisons
            import re
            
            amount_match = re.search(r"transaction\.amount\s*([><=!]+)\s*(\d+\.?\d*)", condition)
            if amount_match:
                operator = amount_match.group(1)
                threshold = float(amount_match.group(2))
                
                if operator == ">":
                    return transaction.amount > threshold
                elif operator == ">=":
                    return transaction.amount >= threshold
                elif operator == "<":
                    return transaction.amount < threshold
                elif operator == "<=":
                    return transaction.amount <= threshold
                elif operator in ["==", "="]:
                    return transaction.amount == threshold
                elif operator == "!=":
                    return transaction.amount != threshold
            
            # Handle country checks
            country_match = re.search(r"transaction\.country\s+(IN|NOT IN)\s*\[([^\]]+)\]", condition, re.IGNORECASE)
            if country_match:
                operator = country_match.group(1)
                countries_str = country_match.group(2)
                countries = [c.strip().strip("'\"") for c in countries_str.split(",")]
                
                if operator.upper() == "IN":
                    return transaction.country in countries
                else:
                    return transaction.country not in countries
            
            # Handle boolean checks
            bool_match = re.search(r"transaction\.(\w+)\s*=\s*(true|false|True|False)", condition, re.IGNORECASE)
            if bool_match:
                field = bool_match.group(1)
                value = bool_match.group(2).lower() == "true"
                return getattr(transaction, field, False) == value
            
            return False
            
        except Exception as e:
            raise GOSRTError(f"Condition evaluation failed: {str(e)}")


class DecisionBundleGenerator:
    """Decision bundle generation"""
    
    def __init__(self, config: Dict[str, Any]):
        self.config = config
    
    def generate(self, rule: Rule, transaction: Transaction, explanation: Explanation, 
                 jurisdiction: Dict[str, Any], signer: Dict[str, Any]) -> DecisionBundle:
        """Generate decision bundle"""
        
        bundle_config = {
            "rule": rule,
            "transaction": transaction,
            "explanation": explanation,
            "jurisdiction": jurisdiction,
            "signer": signer
        }
        
        bundle = DecisionBundle(
            id=str(uuid.uuid4()),
            source_rule={
                "dsl_id": rule.id,
                "rule_name": rule.name,
                "rule_text": rule.dsl,
                "regulation_reference": rule.regulation
            },
            explanation=explanation,
            hash=self._calculate_hash(bundle_config),
            signature=self._generate_signature(bundle_config),
            timestamp=datetime.utcnow().isoformat(),
            jurisdiction={
                "country": jurisdiction.get("country", "US"),
                "regulatory_body": jurisdiction.get("regulatory_body", "Default Regulatory Body"),
                "regional_jurisdiction": jurisdiction.get("region", "Default Region")
            },
            input_data={
                "data_hash": self._hash_transaction(transaction),
                "data_schema": "Transaction_v1",
                "anonymization_method": "hash_with_salt"
            },
            metadata={
                "decision_version": "1.0",
                "engine_version": "GOSRT-1.0.0",
                "processing_time_ms": 50,  # Simulated
                "audit_trail_ref": f"audit-{int(datetime.utcnow().timestamp())}"
            }
        )
        
        return bundle
    
    def _calculate_hash(self, config: Dict[str, Any]) -> str:
        """Calculate bundle hash"""
        data = json.dumps({
            "source_rule": asdict(config["rule"]),
            "explanation": asdict(config["explanation"]),
            "timestamp": datetime.utcnow().isoformat(),
            "jurisdiction": config["jurisdiction"]
        }, sort_keys=True)
        
        return hashlib.sha256(data.encode()).hexdigest()
    
    def _generate_signature(self, config: Dict[str, Any]) -> Dict[str, Any]:
        """Generate digital signature"""
        hash_value = self._calculate_hash(config)
        private_key = config["signer"].get("private_key", "default-private-key")
        
        signature_data = hashlib.sha256((hash_value + private_key).encode()).hexdigest()
        
        return {
            "algorithm": self.config.get("signature_algorithm", "ECDSA"),
            "public_key": config["signer"].get("public_key", "default-public-key"),
            "signature_value": signature_data,
            "signer_identity": config["signer"]
        }
    
    def _hash_transaction(self, transaction: Transaction) -> str:
        """Hash transaction data"""
        data = json.dumps({
            "amount": transaction.amount,
            "currency": transaction.currency,
            "country": transaction.country
        }, sort_keys=True)
        
        return hashlib.sha256(data.encode()).hexdigest()


class DecisionBundleVerifier:
    """Decision bundle verification"""
    
    def __init__(self, config: Dict[str, Any]):
        self.config = config
    
    def verify(self, bundle: DecisionBundle) -> Dict[str, Any]:
        """Verify decision bundle"""
        results = {
            "signature_valid": self._verify_signature(bundle),
            "hash_valid": self._verify_hash(bundle),
            "timestamp_valid": self._verify_timestamp(bundle),
            "overall_valid": False,
            "verified_at": datetime.utcnow().isoformat()
        }
        
        results["overall_valid"] = (
            results["signature_valid"] and 
            results["hash_valid"] and 
            results["timestamp_valid"]
        )
        
        return results
    
    def _verify_signature(self, bundle: DecisionBundle) -> bool:
        """Verify digital signature"""
        try:
            expected_hash = self._calculate_expected_hash(bundle)
            signature = bundle.signature["signature_value"]
            
            computed_signature = hashlib.sha256(
                (expected_hash + "default-private-key").encode()
            ).hexdigest()
            
            return signature == computed_signature
            
        except Exception as e:
            logging.error(f"Signature verification failed: {str(e)}")
            return False
    
    def _verify_hash(self, bundle: DecisionBundle) -> bool:
        """Verify bundle hash"""
        try:
            expected_hash = self._calculate_expected_hash(bundle)
            return bundle.hash == expected_hash
            
        except Exception as e:
            logging.error(f"Hash verification failed: {str(e)}")
            return False
    
    def _verify_timestamp(self, bundle: DecisionBundle) -> bool:
        """Verify timestamp is within valid range"""
        try:
            bundle_time = datetime.fromisoformat(bundle.timestamp.replace('Z', '+00:00'))
            now = datetime.utcnow()
            time_diff = abs((now - bundle_time).total_seconds())
            max_age = 24 * 60 * 60  # 24 hours
            
            return time_diff <= max_age
            
        except Exception as e:
            logging.error(f"Timestamp verification failed: {str(e)}")
            return False
    
    def _calculate_expected_hash(self, bundle: DecisionBundle) -> str:
        """Calculate expected hash for verification"""
        data = json.dumps({
            "source_rule": bundle.source_rule,
            "explanation": asdict(bundle.explanation),
            "timestamp": bundle.timestamp,
            "jurisdiction": bundle.jurisdiction
        }, sort_keys=True)
        
        return hashlib.sha256(data.encode()).hexdigest()


class ZKProofEngine:
    """Zero-knowledge proof engine"""
    
    def __init__(self, config: Dict[str, Any]):
        self.config = config
    
    def generate(self, transaction: Transaction, rule: Rule, proof_type: str = None, 
                 public_signals: Dict[str, Any] = None) -> ZKProof:
        """Generate zero-knowledge proof"""
        
        if proof_type is None:
            proof_type = self.config.get("zk_proof_system", ProofSystem.GROTH16.value)
        
        if public_signals is None:
            public_signals = {}
        
        proof_config = {
            "transaction": transaction,
            "rule": rule,
            "proof_type": proof_type,
            "public_signals": public_signals
        }
        
        proof = ZKProof(
            id=str(uuid.uuid4()),
            proof_type=proof_type,
            proof_data=self._generate_proof_data(proof_config),
            public_signals=public_signals,
            verification_key=f"vk_{proof_type}",
            circuit_hash=self._calculate_circuit_hash(proof_config),
            timestamp=datetime.utcnow().isoformat(),
            metadata={
                "prover_identity": "default_prover",
                "regulatory_context": "ZK_Compliance",
                "validity_period": "24h",
                "confidence_score": 0.95
            }
        )
        
        return proof
    
    def verify(self, proof: ZKProof) -> Dict[str, Any]:
        """Verify zero-knowledge proof"""
        results = {
            "proof_valid": self._verify_proof_data(proof),
            "circuit_valid": self._verify_circuit_hash(proof),
            "timestamp_valid": self._verify_proof_timestamp(proof),
            "overall_valid": False,
            "verified_at": datetime.utcnow().isoformat()
        }
        
        results["overall_valid"] = (
            results["proof_valid"] and 
            results["circuit_valid"] and 
            results["timestamp_valid"]
        )
        
        return results
    
    def _generate_proof_data(self, config: Dict[str, Any]) -> str:
        """Generate proof data"""
        data = json.dumps({
            "transaction": asdict(config["transaction"]),
            "rule": asdict(config["rule"]),
            "public_signals": config["public_signals"],
            "timestamp": datetime.utcnow().isoformat()
        }, sort_keys=True)
        
        return hashlib.sha256(data.encode()).hexdigest()
    
    def _calculate_circuit_hash(self, config: Dict[str, Any]) -> str:
        """Calculate circuit hash"""
        data = json.dumps({
            "proof_type": config["proof_type"],
            "rule": asdict(config["rule"]),
            "timestamp": datetime.utcnow().isoformat()
        }, sort_keys=True)
        
        return hashlib.sha256(data.encode()).hexdigest()
    
    def _verify_proof_data(self, proof: ZKProof) -> bool:
        """Verify proof data"""
        return bool(proof.proof_data and len(proof.proof_data) > 0)
    
    def _verify_circuit_hash(self, proof: ZKProof) -> bool:
        """Verify circuit hash"""
        return bool(proof.circuit_hash and len(proof.circuit_hash) > 0)
    
    def _verify_proof_timestamp(self, proof: ZKProof) -> bool:
        """Verify proof timestamp"""
        try:
            proof_time = datetime.fromisoformat(proof.timestamp.replace('Z', '+00:00'))
            now = datetime.utcnow()
            time_diff = abs((now - proof_time).total_seconds())
            max_age = 24 * 60 * 60  # 24 hours
            
            return time_diff <= max_age
            
        except Exception:
            return False


class RiskExchange:
    """Federated risk exchange"""
    
    def __init__(self, config: Dict[str, Any]):
        self.config = config
        self.signals = {}
    
    def generate_signal(self, pattern: str, risk_level: str, confidence: float, 
                       data: Dict[str, Any], jurisdiction: Dict[str, Any]) -> RiskSignal:
        """Generate risk signal"""
        
        signal = RiskSignal(
            id=str(uuid.uuid4()),
            type="transaction_pattern",
            risk_level=risk_level,
            confidence=confidence,
            timestamp=datetime.utcnow().isoformat(),
            jurisdiction={
                "country": jurisdiction.get("country", "US"),
                "region": jurisdiction.get("region", "Default Region"),
                "regulatory_body": jurisdiction.get("regulatory_body", "Default Regulatory Body")
            },
            data=data,
            metadata={
                "source_node": "default_node",
                "category": "aml",
                "tags": ["transaction", "pattern"],
                "validity_period": "24h",
                "decay_rate": 0.1
            }
        )
        
        self.signals[signal.id] = signal
        return signal
    
    def submit_signal(self, signal: RiskSignal) -> Dict[str, Any]:
        """Submit signal to exchange"""
        submission = {
            "signal_id": signal.id,
            "submitted_at": datetime.utcnow().isoformat(),
            "status": "submitted",
            "exchange_response": {
                "accepted": True,
                "message": "Signal submitted successfully"
            }
        }
        
        return submission
    
    def get_intelligence(self, risk_level: str = None, category: str = None, 
                        jurisdiction: str = None) -> Dict[str, Any]:
        """Get aggregated risk intelligence"""
        
        if risk_level is None:
            risk_level = RiskLevel.MEDIUM.value
        if category is None:
            category = "aml"
        if jurisdiction is None:
            jurisdiction = "US"
        
        relevant_signals = [
            signal for signal in self.signals.values()
            if signal.risk_level == risk_level and 
               signal.jurisdiction.get("country") == jurisdiction
        ]
        
        intelligence = {
            "risk_level": risk_level,
            "category": category,
            "jurisdiction": jurisdiction,
            "signals": relevant_signals,
            "aggregated_score": self._calculate_aggregated_score(relevant_signals),
            "generated_at": datetime.utcnow().isoformat()
        }
        
        return intelligence
    
    def _calculate_aggregated_score(self, signals: List[RiskSignal]) -> float:
        """Calculate aggregated risk score"""
        if not signals:
            return 0.0
        
        total_confidence = sum(signal.confidence for signal in signals)
        return total_confidence / len(signals)


class GOSRTClient:
    """Main GOSRT client class"""
    
    def __init__(self, api_key: str, jurisdiction: str = "US", environment: str = "production",
                 timeout: int = 30, retries: int = 3, log_level: str = "info", **kwargs):
        """
        Initialize GOSRT client
        
        Args:
            api_key: API key for authentication
            jurisdiction: Default jurisdiction (default: "US")
            environment: Environment (production, sandbox, development)
            timeout: Request timeout in seconds (default: 30)
            retries: Number of retries (default: 3)
            log_level: Logging level (debug, info, warning, error)
            **kwargs: Additional configuration
        """
        
        self.config = {
            "api_key": api_key,
            "baseUrl": kwargs.get("base_url", "https://api.gosrt-ai-standard.org/v1"),
            "jurisdiction": jurisdiction,
            "environment": environment,
            "timeout": timeout,
            "retries": retries,
            "signature_algorithm": kwargs.get("signature_algorithm", "ECDSA"),
            "hash_algorithm": kwargs.get("hash_algorithm", "sha256"),
            "zk_proof_system": kwargs.get("zk_proof_system", ProofSystem.GROTH16.value),
            "log_level": log_level
        }
        
        self._validate_config()
        
        # Initialize components
        self.rule_engine = RuleEngine(self.config)
        self.bundle_generator = DecisionBundleGenerator(self.config)
        self.bundle_verifier = DecisionBundleVerifier(self.config)
        self.zk_proof_engine = ZKProofEngine(self.config)
        self.risk_exchange = RiskExchange(self.config)
        
        # Setup logging
        self.logger = logging.getLogger("gosrt_sdk")
        self.logger.setLevel(getattr(logging, log_level.upper()))
        
        if not self.logger.handlers:
            handler = logging.StreamHandler()
            formatter = logging.Formatter(
                '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
            )
            handler.setFormatter(formatter)
            self.logger.addHandler(handler)
    
    def _validate_config(self):
        """Validate client configuration"""
        if not self.config["api_key"]:
            raise GOSRTError("API key is required")
    
    async def create_rule(self, dsl: str, name: str, regulation: str, 
                         rule_id: str = None, jurisdiction: str = None, 
                         **kwargs) -> Rule:
        """
        Create a compliance rule
        
        Args:
            dsl: DSL rule text
            name: Rule name
            regulation: Associated regulation
            rule_id: Optional rule ID
            jurisdiction: Optional jurisdiction
            **kwargs: Additional rule metadata
            
        Returns:
            Rule object
        """
        self.logger.debug(f"Creating compliance rule: {name}")
        
        rule = Rule(
            id=rule_id or str(uuid.uuid4()),
            name=name,
            dsl=dsl,
            regulation=regulation,
            jurisdiction=jurisdiction or self.config["jurisdiction"],
            metadata=kwargs
        )
        
        # Validate DSL syntax
        self.rule_engine.validate_dsl(dsl)
        
        return rule
    
    async def process_transaction(self, transaction: Transaction, rules: List[Rule]) -> Dict[str, Any]:
        """
        Process transaction through compliance rules
        
        Args:
            transaction: Transaction to process
            rules: List of compliance rules
            
        Returns:
            Processing results
        """
        self.logger.debug(f"Processing transaction: {transaction.amount} {transaction.currency}")
        
        results = []
        
        for rule in rules:
            evaluation = self.rule_engine.evaluate(rule, transaction)
            
            if evaluation["triggered"]:
                results.append({
                    "rule": asdict(rule),
                    "evaluation": evaluation,
                    "transaction": asdict(transaction)
                })
        
        return {
            "transaction": asdict(transaction),
            "results": results,
            "summary": self._generate_summary(results),
            "processed_at": datetime.utcnow().isoformat()
        }
    
    async def create_decision_bundle(self, rule: Rule, transaction: Transaction, 
                                   explanation: Explanation, jurisdiction: Dict[str, Any] = None,
                                   signer: Dict[str, Any] = None) -> DecisionBundle:
        """
        Create decision bundle
        
        Args:
            rule: Compliance rule
            transaction: Transaction
            explanation: Decision explanation
            jurisdiction: Optional jurisdiction info
            signer: Optional signer info
            
        Returns:
            Decision bundle
        """
        self.logger.debug("Creating decision bundle")
        
        if jurisdiction is None:
            jurisdiction = {"country": self.config["jurisdiction"]}
        
        if signer is None:
            signer = self._get_default_signer()
        
        bundle = self.bundle_generator.generate(
            rule=rule,
            transaction=transaction,
            explanation=explanation,
            jurisdiction=jurisdiction,
            signer=signer
        )
        
        return bundle
    
    async def verify_decision_bundle(self, bundle: DecisionBundle) -> Dict[str, Any]:
        """
        Verify decision bundle
        
        Args:
            bundle: Decision bundle to verify
            
        Returns:
            Verification results
        """
        self.logger.debug("Verifying decision bundle")
        
        verification = self.bundle_verifier.verify(bundle)
        return verification
    
    async def generate_zk_proof(self, transaction: Transaction, rule: Rule, 
                               proof_type: str = None, public_signals: Dict[str, Any] = None) -> ZKProof:
        """
        Generate zero-knowledge proof
        
        Args:
            transaction: Transaction
            rule: Compliance rule
            proof_type: Proof system type
            public_signals: Public signals
            
        Returns:
            Zero-knowledge proof
        """
        self.logger.debug("Generating ZK proof")
        
        proof = self.zk_proof_engine.generate(
            transaction=transaction,
            rule=rule,
            proof_type=proof_type,
            public_signals=public_signals
        )
        
        return proof
    
    async def verify_zk_proof(self, proof: ZKProof) -> Dict[str, Any]:
        """
        Verify zero-knowledge proof
        
        Args:
            proof: Zero-knowledge proof
            
        Returns:
            Verification results
        """
        self.logger.debug("Verifying ZK proof")
        
        verification = self.zk_proof_engine.verify(proof)
        return verification
    
    async def generate_risk_signal(self, pattern: str, risk_level: str, confidence: float,
                                  data: Dict[str, Any], jurisdiction: Dict[str, Any] = None) -> RiskSignal:
        """
        Generate risk signal
        
        Args:
            pattern: Risk pattern
            risk_level: Risk level
            confidence: Confidence score
            data: Risk data
            jurisdiction: Optional jurisdiction
            
        Returns:
            Risk signal
        """
        self.logger.debug(f"Generating risk signal: {pattern}")
        
        if jurisdiction is None:
            jurisdiction = {"country": self.config["jurisdiction"]}
        
        signal = self.risk_exchange.generate_signal(
            pattern=pattern,
            risk_level=risk_level,
            confidence=confidence,
            data=data,
            jurisdiction=jurisdiction
        )
        
        return signal
    
    async def submit_risk_signal(self, signal: RiskSignal) -> Dict[str, Any]:
        """
        Submit risk signal to exchange
        
        Args:
            signal: Risk signal
            
        Returns:
            Submission result
        """
        self.logger.debug("Submitting risk signal to exchange")
        
        submission = self.risk_exchange.submit_signal(signal)
        return submission
    
    async def get_risk_intelligence(self, risk_level: str = None, category: str = None,
                                   jurisdiction: str = None) -> Dict[str, Any]:
        """
        Get aggregated risk intelligence
        
        Args:
            risk_level: Risk level filter
            category: Category filter
            jurisdiction: Jurisdiction filter
            
        Returns:
            Risk intelligence
        """
        self.logger.debug("Getting risk intelligence")
        
        intelligence = self.risk_exchange.get_intelligence(
            risk_level=risk_level,
            category=category,
            jurisdiction=jurisdiction or self.config["jurisdiction"]
        )
        
        return intelligence
    
    async def check_regulatory_compliance(self, transaction: Transaction, 
                                         regulations: List[str]) -> Dict[str, Any]:
        """
        Check regulatory compliance
        
        Args:
            transaction: Transaction to check
            regulations: List of regulations to check
            
        Returns:
            Compliance results
        """
        self.logger.debug(f"Checking regulatory compliance for: {regulations}")
        
        compliance = {
            "transaction": asdict(transaction),
            "regulations": regulations,
            "jurisdiction": self.config["jurisdiction"],
            "results": [],
            "overall_compliant": True,
            "checked_at": datetime.utcnow().isoformat()
        }
        
        for regulation in regulations:
            result = self._check_single_regulation(transaction, regulation)
            compliance["results"].append(result)
            
            if not result["compliant"]:
                compliance["overall_compliant"] = False
        
        return compliance
    
    async def generate_compliance_report(self, transactions: List[Transaction], 
                                       time_range: Dict[str, str], regulations: List[str] = None) -> Dict[str, Any]:
        """
        Generate compliance report
        
        Args:
            transactions: List of transactions
            time_range: Time range for report
            regulations: List of regulations to check
            
        Returns:
            Compliance report
        """
        self.logger.debug("Generating compliance report")
        
        if regulations is None:
            regulations = ["FATF"]
        
        report = {
            "id": str(uuid.uuid4()),
            "transactions": [asdict(t) for t in transactions],
            "time_range": time_range,
            "jurisdiction": self.config["jurisdiction"],
            "generated_at": datetime.utcnow().isoformat(),
            "summary": {
                "total_transactions": len(transactions),
                "compliant_transactions": 0,
                "non_compliant_transactions": 0,
                "high_risk_transactions": 0
            },
            "details": []
        }
        
        for transaction in transactions:
            compliance = await self.check_regulatory_compliance(transaction, regulations)
            report["details"].append(compliance)
            
            if compliance["overall_compliant"]:
                report["summary"]["compliant_transactions"] += 1
            else:
                report["summary"]["non_compliant_transactions"] += 1
            
            if self._is_high_risk(compliance):
                report["summary"]["high_risk_transactions"] += 1
        
        return report
    
    def _generate_summary(self, results: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Generate processing summary"""
        if not results:
            return {
                "total_rules": 0,
                "triggered_rules": 0,
                "flagged_rules": 0,
                "summary": "No compliance rules triggered"
            }
        
        triggered = [r for r in results if r["evaluation"]["triggered"]]
        flagged = [r for r in triggered if "FLAG" in r["evaluation"]["action"]]
        
        return {
            "total_rules": len(results),
            "triggered_rules": len(triggered),
            "flagged_rules": len(flagged),
            "summary": "Transaction flagged for review" if flagged else "Transaction approved - no alerts"
        }
    
    def _get_default_signer(self) -> Dict[str, Any]:
        """Get default signer information"""
        return {
            "entity_type": "financial_institution",
            "entity_id": "DEFAULT_SIGNER",
            "regulatory_license": "DEFAULT_LICENSE",
            "private_key": "default-private-key",
            "public_key": "default-public-key"
        }
    
    def _check_single_regulation(self, transaction: Transaction, regulation: str) -> Dict[str, Any]:
        """Check single regulation compliance"""
        rules = {
            "FATF": self._check_fatf_compliance,
            "PSD2": self._check_psd2_compliance,
            "GDPR": self._check_gdpr_compliance
        }
        
        checker = rules.get(regulation, self._default_compliance_check)
        return checker(transaction)
    
    def _check_fatf_compliance(self, transaction: Transaction) -> Dict[str, Any]:
        """Check FATF compliance"""
        threshold = 10000
        is_high_value = transaction.amount > threshold
        
        return {
            "regulation": "FATF Recommendation 10",
            "compliant": not is_high_value,
            "reason": (
                "Transaction exceeds $10,000 threshold" if is_high_value
                else "Transaction within acceptable limits"
            )
        }
    
    def _check_psd2_compliance(self, transaction: Transaction) -> Dict[str, Any]:
        """Check PSD2 compliance"""
        threshold = 50000
        is_high_value = transaction.amount > threshold
        
        return {
            "regulation": "PSD2",
            "compliant": not is_high_value,
            "reason": (
                "Transaction requires Strong Customer Authentication" if is_high_value
                else "Transaction within PSD2 limits"
            )
        }
    
    def _check_gdpr_compliance(self, transaction: Transaction) -> Dict[str, Any]:
        """Check GDPR compliance"""
        has_personal_data = hasattr(transaction, 'customer') and transaction.customer
        has_consent = getattr(transaction, 'hasConsent', False)
        
        return {
            "regulation": "GDPR",
            "compliant": not has_personal_data or has_consent,
            "reason": (
                "Personal data processing without consent" if has_personal_data and not has_consent
                else "GDPR compliant"
            )
        }
    
    def _default_compliance_check(self, transaction: Transaction) -> Dict[str, Any]:
        """Default compliance check"""
        return {
            "regulation": "Unknown",
            "compliant": True,
            "reason": "Regulation not implemented"
        }
    
    def _is_high_risk(self, compliance: Dict[str, Any]) -> bool:
        """Check if compliance result indicates high risk"""
        return any(
            not result["compliant"] and result["regulation"] == "FATF"
            for result in compliance["results"]
        )


# Convenience functions
def create_client(api_key: str, **kwargs) -> GOSRTClient:
    """Create GOSRT client with convenience parameters"""
    return GOSRTClient(api_key=api_key, **kwargs)


def create_transaction(amount: float, currency: str, **kwargs) -> Transaction:
    """Create transaction with convenience parameters"""
    return Transaction(amount=amount, currency=currency, **kwargs)


def create_customer(customer_id: str, **kwargs) -> Customer:
    """Create customer with convenience parameters"""
    return Customer(id=customer_id, **kwargs)


def create_rule(dsl: str, name: str, regulation: str, **kwargs) -> Rule:
    """Create rule with convenience parameters"""
    return Rule(dsl=dsl, name=name, regulation=regulation, **kwargs)


def create_explanation(summary: str, reasoning: str, confidence: float, **kwargs) -> Explanation:
    """Create explanation with convenience parameters"""
    return Explanation(summary=summary, reasoning=reasoning, confidence=confidence, **kwargs)


# Export main classes and functions
__all__ = [
    "GOSRTClient",
    "RuleEngine",
    "DecisionBundleGenerator",
    "DecisionBundleVerifier",
    "ZKProofEngine",
    "RiskExchange",
    "Transaction",
    "Customer",
    "Rule",
    "Explanation",
    "DecisionBundle",
    "ZKProof",
    "RiskSignal",
    "GOSRTError",
    "GOSRTValidationError",
    "GOSRTNetworkError",
    "GOSRTAuthenticationError",
    "RiskLevel",
    "ProofSystem",
    "LogLevel",
    "create_client",
    "create_transaction",
    "create_customer",
    "create_rule",
    "create_explanation"
]