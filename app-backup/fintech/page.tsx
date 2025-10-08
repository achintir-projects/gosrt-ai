"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import AgentStep from "@/components/AgentStep";
import EvidenceLog from "@/components/EvidenceLog";
import ROIWidget from "@/components/ROIWidget";

interface AgentState {
  name: string;
  status: 'pending' | 'processing' | 'completed';
  result: string;
}

export default function FintechPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [agents, setAgents] = useState<AgentState[]>([
    { name: "Ingestion Agent", status: 'pending', result: "Ready to process transactions" },
    { name: "Policy Agent", status: 'pending', result: "Awaiting transaction data" },
    { name: "Evidence Agent", status: 'pending', result: "Waiting for policy generation" },
    { name: "Filing Agent", status: 'pending', result: "Preparing regulatory submission" }
  ]);
  const [evidence, setEvidence] = useState<any>(null);
  const [filing, setFiling] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const steps = [
    "Upload Transactions",
    "Generate Policy",
    "Create Evidence",
    "Submit Filing",
    "View Results"
  ];

  const runDemo = async () => {
    setIsProcessing(true);
    
    // Step 1: Ingestion
    setCurrentStep(0);
    setAgents(prev => prev.map((agent, i) => 
      i === 0 ? { ...agent, status: 'processing', result: "Processing 5 transactions..." } : agent
    ));
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock ingestion result
    const ingestionResult = {
      total_transactions: 5,
      flagged_transactions: 2,
      high_risk_countries: ['NG', 'AE'],
      processing_time: '0.8s'
    };
    
    setAgents(prev => prev.map((agent, i) => 
      i === 0 ? { ...agent, status: 'completed', result: `Processed ${ingestionResult.total_transactions} transactions, flagged ${ingestionResult.flagged_transactions} for review` } : agent
    ));
    
    // Step 2: Policy
    setCurrentStep(1);
    setAgents(prev => prev.map((agent, i) => 
      i === 1 ? { ...agent, status: 'processing', result: "Generating AML policy..." } : agent
    ));
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Fetch policy
    const policyResponse = await fetch('/api/policy');
    const policyData = await policyResponse.json();
    
    setAgents(prev => prev.map((agent, i) => 
      i === 1 ? { ...agent, status: 'completed', result: `Generated ${policyData.scope} policy with ${policyData.controls.length} controls` } : agent
    ));
    
    // Step 3: Evidence
    setCurrentStep(2);
    setAgents(prev => prev.map((agent, i) => 
      i === 2 ? { ...agent, status: 'processing', result: "Creating audit trail..." } : agent
    ));
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Fetch evidence
    const evidenceResponse = await fetch('/api/evidence');
    const evidenceData = await evidenceResponse.json();
    setEvidence(evidenceData);
    
    setAgents(prev => prev.map((agent, i) => 
      i === 2 ? { ...agent, status: 'completed', result: "Created comprehensive audit trail with watermark" } : agent
    ));
    
    // Step 4: Filing
    setCurrentStep(3);
    setAgents(prev => prev.map((agent, i) => 
      i === 3 ? { ...agent, status: 'processing', result: "Submitting regulatory filing..." } : agent
    ));
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Fetch filing
    const filingResponse = await fetch('/api/filing');
    const filingData = await filingResponse.json();
    setFiling(filingData);
    
    setAgents(prev => prev.map((agent, i) => 
      i === 3 ? { ...agent, status: 'completed', result: `Submitted ${filingData.report_type} to ${filingData.jurisdiction} authorities` } : agent
    ));
    
    setCurrentStep(4);
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              G
            </div>
            <span className="text-xl font-bold">GOSRT AI</span>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => router.push('/')}
              className="text-gray-600 hover:text-gray-900"
            >
              Back to Home
            </button>
            <span className="text-sm text-gray-500">Fintech Demo</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Demo Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Fintech Compliance Demo
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Experience how GOSRT AI automates AML compliance from transaction processing to regulatory filing
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={runDemo}
            disabled={isProcessing}
            className="px-8 py-3 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing ? 'Running Demo...' : 'Run AML Compliance Demo'}
          </motion.button>
        </motion.div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  index <= currentStep ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
                }`}>
                  {index + 1}
                </div>
                <span className="ml-2 text-sm text-gray-600 hidden md:block">{step}</span>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-1 mx-2 ${index < currentStep ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Agent Workflow */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Agent Workflow</h2>
              <div className="space-y-4">
                {agents.map((agent, index) => (
                  <AgentStep
                    key={index}
                    agent={agent.name}
                    result={agent.result}
                    isActive={agent.status === 'processing'}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            {/* Evidence Log */}
            {evidence && (
              <EvidenceLog evidence={evidence} />
            )}

            {/* Filing Status */}
            {filing && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-50 border border-green-200 rounded-lg p-4"
              >
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Filing Status
                </h3>
                <div className="space-y-1 text-sm">
                  <p><strong>Filing ID:</strong> {filing.filing_id}</p>
                  <p><strong>Jurisdiction:</strong> {filing.jurisdiction}</p>
                  <p><strong>Status:</strong> <span className="text-green-600 font-semibold">{filing.status}</span></p>
                  <p><strong>Submitted:</strong> {filing.submission_date}</p>
                </div>
              </motion.div>
            )}

            {/* ROI Widget */}
            <ROIWidget />
          </div>
        </div>

        {/* Narration Script */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6"
        >
          <h3 className="text-lg font-bold mb-3">💡 Demo Narration</h3>
          <div className="space-y-2 text-sm text-gray-700">
            <p>"Today, compliance officers spend weeks gathering evidence and filing AML returns. Let's see what happens with GOSRT."</p>
            <p>"We upload raw transactions. Instantly, our Ingestion Agent flags risks."</p>
            <p>"The Policy Agent generates an AML policy draft in seconds."</p>
            <p>"The Evidence Agent writes the audit log automatically."</p>
            <p>"Our Filing Agent submits the return, and regulators see it live."</p>
            <p><strong>"Your evidence writes itself. Compliance in minutes, not months."</strong></p>
          </div>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 text-center"
        >
          <h3 className="text-xl font-bold mb-4">Ready to See More?</h3>
          <div className="flex justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/regulator')}
              className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
            >
              View Regulator Dashboard
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/consultant')}
              className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors"
            >
              Explore Consultant Marketplace
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/wrap-up')}
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              View Demo Summary
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}