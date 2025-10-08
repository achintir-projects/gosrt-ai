"""
GOSRT Python SDK
Global OS for Regulatory Technology - Python Client Library

This SDK provides Python bindings for the GOSRT system including:
- Knowledge Object management
- DSL Rule compilation and execution
- Decision Bundle creation and verification
- Zero-knowledge proof operations
- Cross-domain workflow orchestration
"""

import requests
import json
from typing import Dict, List, Any, Optional
from dataclasses import dataclass
from datetime import datetime
import hashlib


@dataclass
class KnowledgeObject:
    """Represents a regulatory knowledge object"""
    ko_id: str
    title: str
    jurisdiction: List[str]
    domain: str
    category: str
    confidence: str
    publisher: str
    effective_date: str
    status: str
    tags: List[str]
    trust_tier: Optional[str] = None
    last_sync: Optional[str] = None


@dataclass
class DSLRule:
    """Represents a compliance DSL rule"""
    id: str
    name: str
    content: str
    jurisdiction: str
    domain: str
    status: str
    last_modified: str
    tests: List[Dict]


@dataclass
class DecisionBundle:
    """Represents a signed, explainable decision bundle"""
    bundle_id: str
    tenant_id: str
    jurisdiction: str
    agent_type: str
    model_version: str
    input_hash: str
    output_hash: str
    ko_refs: List[str]
    dsl_rule_refs: List[str]
    policy_verdicts: Dict[str, str]
    digital_signature: Optional[str] = None
    timestamp: Optional[str] = None


@dataclass
class ZKProof:
    """Represents a zero-knowledge proof"""
    id: str
    bundle_id: str
    rule_name: str
    proof: str
    verification_key: str
    timestamp: str
    is_valid: bool


class GOSRTClient:
    """Main client class for interacting with the GOSRT system"""
    
    def __init__(self, base_url: str = "http://localhost:3000", api_key: Optional[str] = None):
        """
        Initialize the GOSRT client
        
        Args:
            base_url: Base URL of the GOSRT API server
            api_key: Optional API key for authentication
        """
        self.base_url = base_url.rstrip('/')
        self.api_key = api_key
        self.session = requests.Session()
        
        if api_key:
            self.session.headers.update({"Authorization": f"Bearer {api_key}"})
        
        self.session.headers.update({"Content-Type": "application/json"})
    
    def _make_request(self, method: str, endpoint: str, **kwargs) -> Dict[str, Any]:
        """Make an HTTP request to the GOSRT API"""
        url = f"{self.base_url}{endpoint}"
        response = self.session.request(method, url, **kwargs)
        
        if response.status_code >= 400:
            raise GOSRTAPIError(f"API request failed: {response.status_code} - {response.text}")
        
        return response.json()
    
    # Knowledge Object Operations
    def get_knowledge_objects(self, **filters) -> List[KnowledgeObject]:
        """
        Retrieve knowledge objects with optional filtering
        
        Args:
            **filters: Optional filters (domain, jurisdiction, confidence, etc.)
            
        Returns:
            List of KnowledgeObject instances
        """
        params = {}
        if filters:
            params.update(filters)
        
        response = self._make_request("GET", "/api/airtable", params=params)
        
        if response.get("success"):
            return [
                KnowledgeObject(**ko) for ko in response["data"]["knowledgeObjects"]
            ]
        else:
            raise GOSRTAPIError(f"Failed to fetch knowledge objects: {response.get('error')}")
    
    def compile_ko_to_dsl(self, ko: KnowledgeObject) -> DSLRule:
        """
        Compile a Knowledge Object to DSL rule
        
        Args:
            ko: KnowledgeObject to compile
            
        Returns:
            Compiled DSLRule
        """
        response = self._make_request(
            "POST",
            "/api/ko-to-dsl",
            json={"ko": ko.__dict__}
        )
        
        if response.get("success"):
            return DSLRule(**response["dslRule"])
        else:
            raise GOSRTAPIError(f"Failed to compile KO to DSL: {response.get('error')}")
    
    # Decision Bundle Operations
    def create_decision_bundle(self, dsl_rule: DSLRule, knowledge_object: KnowledgeObject) -> DecisionBundle:
        """
        Create a decision bundle from DSL rule and knowledge object
        
        Args:
            dsl_rule: Compiled DSL rule
            knowledge_object: Source knowledge object
            
        Returns:
            Created DecisionBundle
        """
        response = self._make_request(
            "POST",
            "/api/create-bundle",
            json={
                "dslRule": dsl_rule.__dict__,
                "knowledgeObject": knowledge_object.__dict__
            }
        )
        
        if response.get("success"):
            return DecisionBundle(**response["bundle"])
        else:
            raise GOSRTAPIError(f"Failed to create decision bundle: {response.get('error')}")
    
    def verify_bundle_signature(self, bundle: DecisionBundle) -> bool:
        """
        Verify the digital signature of a decision bundle
        
        Args:
            bundle: DecisionBundle to verify
            
        Returns:
            True if signature is valid, False otherwise
        """
        if not bundle.digital_signature:
            return False
        
        # In a real implementation, this would verify the cryptographic signature
        # For demo purposes, we'll check if the signature starts with "sig_"
        return bundle.digital_signature.startswith("sig_")
    
    # Zero-Knowledge Proof Operations
    def generate_zk_proof(self, bundle_id: str, rule_name: str, compliance_check: str, inputs: Dict[str, Any]) -> ZKProof:
        """
        Generate a zero-knowledge proof for a compliance rule
        
        Args:
            bundle_id: ID of the decision bundle
            rule_name: Name of the compliance rule
            compliance_check: Type of compliance check
            inputs: Input data for the compliance check
            
        Returns:
            Generated ZKProof
        """
        response = self._make_request(
            "POST",
            "/api/zk/proof",
            json={
                "bundleId": bundle_id,
                "ruleName": rule_name,
                "complianceCheck": compliance_check,
                "inputs": inputs
            }
        )
        
        if response.get("success"):
            return ZKProof(
                id=f"proof_{bundle_id}_{datetime.now().timestamp()}",
                bundle_id=bundle_id,
                rule_name=rule_name,
                proof=response["proof"],
                verification_key=response["verificationKey"],
                timestamp=datetime.now().isoformat(),
                is_valid=True
            )
        else:
            raise GOSRTAPIError(f"Failed to generate ZK proof: {response.get('error')}")
    
    def verify_zk_proof(self, proof_id: str) -> bool:
        """
        Verify a zero-knowledge proof
        
        Args:
            proof_id: ID of the proof to verify
            
        Returns:
            True if proof is valid, False otherwise
        """
        response = self._make_request("GET", f"/api/zk/proof?proofId={proof_id}")
        
        if response.get("success"):
            return response.get("isValid", False)
        else:
            raise GOSRTAPIError(f"Failed to verify ZK proof: {response.get('error')}")
    
    # Regulatory Feed Operations
    def get_regulatory_feeds(self, **filters) -> List[Dict[str, Any]]:
        """
        Get regulatory feeds with optional filtering
        
        Args:
            **filters: Optional filters (type, trustTier, etc.)
            
        Returns:
            List of regulatory feed data
        """
        params = {}
        if filters:
            params.update(filters)
        
        response = self._make_request("GET", "/api/regulatory-fetcher", params=params)
        
        if response.get("success"):
            return response["feeds"]
        else:
            raise GOSRTAPIError(f"Failed to fetch regulatory feeds: {response.get('error')}")
    
    def sync_regulatory_feed(self, feed_id: str) -> Dict[str, Any]:
        """
        Sync a specific regulatory feed
        
        Args:
            feed_id: ID of the feed to sync
            
        Returns:
            Sync response data
        """
        response = self._make_request(
            "POST",
            "/api/regulatory-fetcher",
            json={"action": "sync", "feedId": feed_id}
        )
        
        if response.get("success"):
            return response
        else:
            raise GOSRTAPIError(f"Failed to sync regulatory feed: {response.get('error')}")
    
    # Workflow Operations
    def execute_workflow(self, workflow_id: str) -> Dict[str, Any]:
        """
        Execute a cross-domain workflow
        
        Args:
            workflow_id: ID of the workflow to execute
            
        Returns:
            Execution response data
        """
        response = self._make_request(
            "POST",
            "/api/workflows/execute",
            json={"workflowId": workflow_id}
        )
        
        if response.get("success"):
            return response
        else:
            raise GOSRTAPIError(f"Failed to execute workflow: {response.get('error')}")
    
    # Utility Methods
    def calculate_hash(self, data: Any) -> str:
        """
        Calculate SHA256 hash of data
        
        Args:
            data: Data to hash
            
        Returns:
            Hexadecimal hash string
        """
        if isinstance(data, (dict, list)):
            data = json.dumps(data, sort_keys=True)
        elif not isinstance(data, str):
            data = str(data)
        
        return hashlib.sha256(data.encode()).hexdigest()
    
    def validate_bundle_integrity(self, bundle: DecisionBundle) -> bool:
        """
        Validate the integrity of a decision bundle
        
        Args:
            bundle: DecisionBundle to validate
            
        Returns:
            True if bundle is valid, False otherwise
        """
        # Check required fields
        required_fields = ["bundle_id", "tenant_id", "jurisdiction", "agent_type"]
        for field in required_fields:
            if not getattr(bundle, field):
                return False
        
        # Verify digital signature if present
        if bundle.digital_signature:
            return self.verify_bundle_signature(bundle)
        
        return True


class GOSRTAPIError(Exception):
    """Exception raised for GOSRT API errors"""
    pass


# Convenience functions for quick start
def create_client(base_url: str = "http://localhost:3000", api_key: Optional[str] = None) -> GOSRTClient:
    """
    Create a GOSRT client instance
    
    Args:
        base_url: Base URL of the GOSRT API server
        api_key: Optional API key for authentication
        
    Returns:
        GOSRTClient instance
    """
    return GOSRTClient(base_url, api_key)


# Example usage
if __name__ == "__main__":
    # Initialize client
    client = create_client()
    
    try:
        # Get knowledge objects
        kos = client.get_knowledge_objects()
        print(f"Found {len(kos)} knowledge objects")
        
        if kos:
            # Compile first KO to DSL
            dsl_rule = client.compile_ko_to_dsl(kos[0])
            print(f"Compiled DSL rule: {dsl_rule.name}")
            
            # Create decision bundle
            bundle = client.create_decision_bundle(dsl_rule, kos[0])
            print(f"Created decision bundle: {bundle.bundle_id}")
            
            # Generate ZK proof
            proof = client.generate_zk_proof(
                bundle.bundle_id,
                dsl_rule.name,
                "AML_CHECK",
                {"amount": 1500, "jurisdiction": "EU"}
            )
            print(f"Generated ZK proof: {proof.id}")
            
            # Verify proof
            is_valid = client.verify_zk_proof(proof.id)
            print(f"Proof is valid: {is_valid}")
            
    except GOSRTAPIError as e:
        print(f"API Error: {e}")
    except Exception as e:
        print(f"Error: {e}")