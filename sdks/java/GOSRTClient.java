/*
 * GOSRT Java SDK
 * Global OS for Regulatory Technology - Java Client Library
 * 
 * This SDK provides Java bindings for the GOSRT system including:
 * - Knowledge Object management
 * - DSL Rule compilation and execution
 * - Decision Bundle creation and verification
 * - Zero-knowledge proof operations
 * - Cross-domain workflow orchestration
 */

package com.gosrt.sdk;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.concurrent.CompletableFuture;

public class GOSRTClient {
    private final String baseUrl;
    private final String apiKey;
    private final HttpClient httpClient;
    private final ObjectMapper objectMapper;
    
    public GOSRTClient(String baseUrl, String apiKey) {
        this.baseUrl = baseUrl.replaceAll("/$", "");
        this.apiKey = apiKey;
        this.httpClient = HttpClient.newHttpClient();
        this.objectMapper = new ObjectMapper();
    }
    
    public GOSRTClient(String baseUrl) {
        this(baseUrl, null);
    }
    
    // Inner classes for data models
    public static class KnowledgeObject {
        private String koId;
        private String title;
        private List<String> jurisdiction;
        private String domain;
        private String category;
        private String confidence;
        private String publisher;
        private String effectiveDate;
        private String status;
        private List<String> tags;
        private String trustTier;
        private String lastSync;
        
        // Constructors, getters, and setters
        public KnowledgeObject() {}
        
        public KnowledgeObject(String koId, String title, List<String> jurisdiction, String domain) {
            this.koId = koId;
            this.title = title;
            this.jurisdiction = jurisdiction;
            this.domain = domain;
        }
        
        @JsonProperty("ko_id")
        public String getKoId() { return koId; }
        public void setKoId(String koId) { this.koId = koId; }
        
        @JsonProperty("title")
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
        
        @JsonProperty("jurisdiction")
        public List<String> getJurisdiction() { return jurisdiction; }
        public void setJurisdiction(List<String> jurisdiction) { this.jurisdiction = jurisdiction; }
        
        @JsonProperty("domain")
        public String getDomain() { return domain; }
        public void setDomain(String domain) { this.domain = domain; }
        
        @JsonProperty("category")
        public String getCategory() { return category; }
        public void setCategory(String category) { this.category = category; }
        
        @JsonProperty("confidence")
        public String getConfidence() { return confidence; }
        public void setConfidence(String confidence) { this.confidence = confidence; }
        
        @JsonProperty("publisher")
        public String getPublisher() { return publisher; }
        public void setPublisher(String publisher) { this.publisher = publisher; }
        
        @JsonProperty("effective_date")
        public String getEffectiveDate() { return effectiveDate; }
        public void setEffectiveDate(String effectiveDate) { this.effectiveDate = effectiveDate; }
        
        @JsonProperty("status")
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
        
        @JsonProperty("tags")
        public List<String> getTags() { return tags; }
        public void setTags(List<String> tags) { this.tags = tags; }
        
        @JsonProperty("trust_tier")
        public String getTrustTier() { return trustTier; }
        public void setTrustTier(String trustTier) { this.trustTier = trustTier; }
        
        @JsonProperty("last_sync")
        public String getLastSync() { return lastSync; }
        public void setLastSync(String lastSync) { this.lastSync = lastSync; }
    }
    
    public static class DSLRule {
        private String id;
        private String name;
        private String content;
        private String jurisdiction;
        private String domain;
        private String status;
        private String lastModified;
        private List<Map<String, Object>> tests;
        
        // Constructors, getters, and setters
        public DSLRule() {}
        
        public DSLRule(String id, String name, String content) {
            this.id = id;
            this.name = name;
            this.content = content;
        }
        
        @JsonProperty("id")
        public String getId() { return id; }
        public void setId(String id) { this.id = id; }
        
        @JsonProperty("name")
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        
        @JsonProperty("content")
        public String getContent() { return content; }
        public void setContent(String content) { this.content = content; }
        
        @JsonProperty("jurisdiction")
        public String getJurisdiction() { return jurisdiction; }
        public void setJurisdiction(String jurisdiction) { this.jurisdiction = jurisdiction; }
        
        @JsonProperty("domain")
        public String getDomain() { return domain; }
        public void setDomain(String domain) { this.domain = domain; }
        
        @JsonProperty("status")
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
        
        @JsonProperty("lastModified")
        public String getLastModified() { return lastModified; }
        public void setLastModified(String lastModified) { this.lastModified = lastModified; }
        
        @JsonProperty("tests")
        public List<Map<String, Object>> getTests() { return tests; }
        public void setTests(List<Map<String, Object>> tests) { this.tests = tests; }
    }
    
    public static class DecisionBundle {
        private String bundleId;
        private String tenantId;
        private String jurisdiction;
        private String agentType;
        private String modelVersion;
        private String inputHash;
        private String outputHash;
        private List<String> koRefs;
        private List<String> dslRuleRefs;
        private Map<String, String> policyVerdicts;
        private String digitalSignature;
        private String timestamp;
        
        // Constructors, getters, and setters
        public DecisionBundle() {}
        
        public DecisionBundle(String bundleId, String tenantId, String jurisdiction) {
            this.bundleId = bundleId;
            this.tenantId = tenantId;
            this.jurisdiction = jurisdiction;
        }
        
        @JsonProperty("bundle_id")
        public String getBundleId() { return bundleId; }
        public void setBundleId(String bundleId) { this.bundleId = bundleId; }
        
        @JsonProperty("tenant_id")
        public String getTenantId() { return tenantId; }
        public void setTenantId(String tenantId) { this.tenantId = tenantId; }
        
        @JsonProperty("jurisdiction")
        public String getJurisdiction() { return jurisdiction; }
        public void setJurisdiction(String jurisdiction) { this.jurisdiction = jurisdiction; }
        
        @JsonProperty("agent_type")
        public String getAgentType() { return agentType; }
        public void setAgentType(String agentType) { this.agentType = agentType; }
        
        @JsonProperty("model_version")
        public String getModelVersion() { return modelVersion; }
        public void setModelVersion(String modelVersion) { this.modelVersion = modelVersion; }
        
        @JsonProperty("input_hash")
        public String getInputHash() { return inputHash; }
        public void setInputHash(String inputHash) { this.inputHash = inputHash; }
        
        @JsonProperty("output_hash")
        public String getOutputHash() { return outputHash; }
        public void setOutputHash(String outputHash) { this.outputHash = outputHash; }
        
        @JsonProperty("ko_refs")
        public List<String> getKoRefs() { return koRefs; }
        public void setKoRefs(List<String> koRefs) { this.koRefs = koRefs; }
        
        @JsonProperty("dsl_rule_refs")
        public List<String> getDslRuleRefs() { return dslRuleRefs; }
        public void setDslRuleRefs(List<String> dslRuleRefs) { this.dslRuleRefs = dslRuleRefs; }
        
        @JsonProperty("policy_verdicts")
        public Map<String, String> getPolicyVerdicts() { return policyVerdicts; }
        public void setPolicyVerdicts(Map<String, String> policyVerdicts) { this.policyVerdicts = policyVerdicts; }
        
        @JsonProperty("digital_signature")
        public String getDigitalSignature() { return digitalSignature; }
        public void setDigitalSignature(String digitalSignature) { this.digitalSignature = digitalSignature; }
        
        @JsonProperty("timestamp")
        public String getTimestamp() { return timestamp; }
        public void setTimestamp(String timestamp) { this.timestamp = timestamp; }
    }
    
    public static class ZKProof {
        private String id;
        private String bundleId;
        private String ruleName;
        private String proof;
        private String verificationKey;
        private String timestamp;
        private boolean isValid;
        
        // Constructors, getters, and setters
        public ZKProof() {}
        
        public ZKProof(String id, String bundleId, String ruleName) {
            this.id = id;
            this.bundleId = bundleId;
            this.ruleName = ruleName;
        }
        
        @JsonProperty("id")
        public String getId() { return id; }
        public void setId(String id) { this.id = id; }
        
        @JsonProperty("bundle_id")
        public String getBundleId() { return bundleId; }
        public void setBundleId(String bundleId) { this.bundleId = bundleId; }
        
        @JsonProperty("rule_name")
        public String getRuleName() { return ruleName; }
        public void setRuleName(String ruleName) { this.ruleName = ruleName; }
        
        @JsonProperty("proof")
        public String getProof() { return proof; }
        public void setProof(String proof) { this.proof = proof; }
        
        @JsonProperty("verification_key")
        public String getVerificationKey() { return verificationKey; }
        public void setVerificationKey(String verificationKey) { this.verificationKey = verificationKey; }
        
        @JsonProperty("timestamp")
        public String getTimestamp() { return timestamp; }
        public void setTimestamp(String timestamp) { this.timestamp = timestamp; }
        
        @JsonProperty("is_valid")
        public boolean isValid() { return isValid; }
        public void setValid(boolean valid) { isValid = valid; }
    }
    
    // API Methods
    public List<KnowledgeObject> getKnowledgeObjects(Map<String, String> filters) throws GOSRTAPIException {
        try {
            String url = baseUrl + "/api/airtable";
            HttpRequest.Builder requestBuilder = HttpRequest.newBuilder()
                .uri(URI.create(url))
                .header("Content-Type", "application/json");
            
            if (apiKey != null) {
                requestBuilder.header("Authorization", "Bearer " + apiKey);
            }
            
            HttpRequest request = requestBuilder.GET().build();
            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            
            if (response.statusCode() >= 400) {
                throw new GOSRTAPIException("API request failed: " + response.statusCode() + " - " + response.body());
            }
            
            Map<String, Object> responseBody = objectMapper.readValue(response.body(), new TypeReference<Map<String, Object>>() {});
            if (responseBody.containsKey("success") && (boolean) responseBody.get("success")) {
                Map<String, Object> data = (Map<String, Object>) responseBody.get("data");
                List<Map<String, Object>> knowledgeObjects = (List<Map<String, Object>>) data.get("knowledgeObjects");
                
                List<KnowledgeObject> result = new ArrayList<>();
                for (Map<String, Object> koData : knowledgeObjects) {
                    KnowledgeObject ko = objectMapper.convertValue(koData, KnowledgeObject.class);
                    result.add(ko);
                }
                return result;
            } else {
                throw new GOSRTAPIException("Failed to fetch knowledge objects: " + responseBody.get("error"));
            }
        } catch (IOException | InterruptedException e) {
            throw new GOSRTAPIException("Network error: " + e.getMessage(), e);
        }
    }
    
    public DSLRule compileKOToDSL(KnowledgeObject ko) throws GOSRTAPIException {
        try {
            String url = baseUrl + "/api/ko-to-dsl";
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("ko", ko);
            
            String jsonBody = objectMapper.writeValueAsString(requestBody);
            
            HttpRequest.Builder requestBuilder = HttpRequest.newBuilder()
                .uri(URI.create(url))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(jsonBody));
            
            if (apiKey != null) {
                requestBuilder.header("Authorization", "Bearer " + apiKey);
            }
            
            HttpRequest request = requestBuilder.build();
            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            
            if (response.statusCode() >= 400) {
                throw new GOSRTAPIException("API request failed: " + response.statusCode() + " - " + response.body());
            }
            
            Map<String, Object> responseBody = objectMapper.readValue(response.body(), new TypeReference<Map<String, Object>>() {});
            if (responseBody.containsKey("success") && (boolean) responseBody.get("success")) {
                Map<String, Object> dslRuleData = (Map<String, Object>) responseBody.get("dslRule");
                return objectMapper.convertValue(dslRuleData, DSLRule.class);
            } else {
                throw new GOSRTAPIException("Failed to compile KO to DSL: " + responseBody.get("error"));
            }
        } catch (IOException | InterruptedException e) {
            throw new GOSRTAPIException("Network error: " + e.getMessage(), e);
        }
    }
    
    public DecisionBundle createDecisionBundle(DSLRule dslRule, KnowledgeObject knowledgeObject) throws GOSRTAPIException {
        try {
            String url = baseUrl + "/api/create-bundle";
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("dslRule", dslRule);
            requestBody.put("knowledgeObject", knowledgeObject);
            
            String jsonBody = objectMapper.writeValueAsString(requestBody);
            
            HttpRequest.Builder requestBuilder = HttpRequest.newBuilder()
                .uri(URI.create(url))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(jsonBody));
            
            if (apiKey != null) {
                requestBuilder.header("Authorization", "Bearer " + apiKey);
            }
            
            HttpRequest request = requestBuilder.build();
            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            
            if (response.statusCode() >= 400) {
                throw new GOSRTAPIException("API request failed: " + response.statusCode() + " - " + response.body());
            }
            
            Map<String, Object> responseBody = objectMapper.readValue(response.body(), new TypeReference<Map<String, Object>>() {});
            if (responseBody.containsKey("success") && (boolean) responseBody.get("success")) {
                Map<String, Object> bundleData = (Map<String, Object>) responseBody.get("bundle");
                return objectMapper.convertValue(bundleData, DecisionBundle.class);
            } else {
                throw new GOSRTAPIException("Failed to create decision bundle: " + responseBody.get("error"));
            }
        } catch (IOException | InterruptedException e) {
            throw new GOSRTAPIException("Network error: " + e.getMessage(), e);
        }
    }
    
    public ZKProof generateZKProof(String bundleId, String ruleName, String complianceCheck, Map<String, Object> inputs) throws GOSRTAPIException {
        try {
            String url = baseUrl + "/api/zk/proof";
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("bundleId", bundleId);
            requestBody.put("ruleName", ruleName);
            requestBody.put("complianceCheck", complianceCheck);
            requestBody.put("inputs", inputs);
            
            String jsonBody = objectMapper.writeValueAsString(requestBody);
            
            HttpRequest.Builder requestBuilder = HttpRequest.newBuilder()
                .uri(URI.create(url))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(jsonBody));
            
            if (apiKey != null) {
                requestBuilder.header("Authorization", "Bearer " + apiKey);
            }
            
            HttpRequest request = requestBuilder.build();
            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            
            if (response.statusCode() >= 400) {
                throw new GOSRTAPIException("API request failed: " + response.statusCode() + " - " + response.body());
            }
            
            Map<String, Object> responseBody = objectMapper.readValue(response.body(), new TypeReference<Map<String, Object>>() {});
            if (responseBody.containsKey("success") && (boolean) responseBody.get("success")) {
                ZKProof proof = new ZKProof();
                proof.setId("proof_" + bundleId + "_" + System.currentTimeMillis());
                proof.setBundleId(bundleId);
                proof.setRuleName(ruleName);
                proof.setProof((String) responseBody.get("proof"));
                proof.setVerificationKey((String) responseBody.get("verificationKey"));
                proof.setTimestamp(LocalDateTime.now().format(DateTimeFormatter.ISO_DATE_TIME));
                proof.setValid(true);
                return proof;
            } else {
                throw new GOSRTAPIException("Failed to generate ZK proof: " + responseBody.get("error"));
            }
        } catch (IOException | InterruptedException e) {
            throw new GOSRTAPIException("Network error: " + e.getMessage(), e);
        }
    }
    
    // Utility methods
    public String calculateHash(Object data) throws GOSRTAPIException {
        try {
            String dataString;
            if (data instanceof Map || data instanceof List) {
                dataString = objectMapper.writeValueAsString(data);
            } else {
                dataString = data.toString();
            }
            
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(dataString.getBytes());
            
            StringBuilder hexString = new StringBuilder();
            for (byte b : hash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) {
                    hexString.append('0');
                }
                hexString.append(hex);
            }
            
            return hexString.toString();
        } catch (NoSuchAlgorithmException | IOException e) {
            throw new GOSRTAPIException("Failed to calculate hash: " + e.getMessage(), e);
        }
    }
    
    public boolean verifyBundleSignature(DecisionBundle bundle) {
        if (bundle.getDigitalSignature() == null) {
            return false;
        }
        
        // In a real implementation, this would verify the cryptographic signature
        // For demo purposes, we'll check if the signature starts with "sig_"
        return bundle.getDigitalSignature().startsWith("sig_");
    }
    
    public boolean validateBundleIntegrity(DecisionBundle bundle) {
        // Check required fields
        String[] requiredFields = {"bundle_id", "tenant_id", "jurisdiction", "agent_type"};
        for (String field : requiredFields) {
            switch (field) {
                case "bundle_id":
                    if (bundle.getBundleId() == null) return false;
                    break;
                case "tenant_id":
                    if (bundle.getTenantId() == null) return false;
                    break;
                case "jurisdiction":
                    if (bundle.getJurisdiction() == null) return false;
                    break;
                case "agent_type":
                    if (bundle.getAgentType() == null) return false;
                    break;
            }
        }
        
        // Verify digital signature if present
        if (bundle.getDigitalSignature() != null) {
            return verifyBundleSignature(bundle);
        }
        
        return true;
    }
    
    // Async versions
    public CompletableFuture<List<KnowledgeObject>> getKnowledgeObjectsAsync(Map<String, String> filters) {
        return CompletableFuture.supplyAsync(() -> {
            try {
                return getKnowledgeObjects(filters);
            } catch (GOSRTAPIException e) {
                throw new CompletionException(e);
            }
        });
    }
    
    public CompletableFuture<DSLRule> compileKOToDSLAsync(KnowledgeObject ko) {
        return CompletableFuture.supplyAsync(() -> {
            try {
                return compileKOToDSL(ko);
            } catch (GOSRTAPIException e) {
                throw new CompletionException(e);
            }
        });
    }
    
    public CompletableFuture<DecisionBundle> createDecisionBundleAsync(DSLRule dslRule, KnowledgeObject knowledgeObject) {
        return CompletableFuture.supplyAsync(() -> {
            try {
                return createDecisionBundle(dslRule, knowledgeObject);
            } catch (GOSRTAPIException e) {
                throw new CompletionException(e);
            }
        });
    }
    
    public CompletableFuture<ZKProof> generateZKProofAsync(String bundleId, String ruleName, String complianceCheck, Map<String, Object> inputs) {
        return CompletableFuture.supplyAsync(() -> {
            try {
                return generateZKProof(bundleId, ruleName, complianceCheck, inputs);
            } catch (GOSRTAPIException e) {
                throw new CompletionException(e);
            }
        });
    }
}

class GOSRTAPIException extends Exception {
    public GOSRTAPIException(String message) {
        super(message);
    }
    
    public GOSRTAPIException(String message, Throwable cause) {
        super(message, cause);
    }
}