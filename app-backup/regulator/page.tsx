"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface Filing {
  filing_id: string;
  entity_id: string;
  jurisdiction: string;
  report_type: string;
  status: string;
  submission_date: string;
  risk_score: number;
}

interface RiskHeatmap {
  country: string;
  risk_level: 'low' | 'medium' | 'high';
  filings_count: number;
}

export default function RegulatorPage() {
  const router = useRouter();
  const [filings, setFilings] = useState<Filing[]>([]);
  const [heatmap, setHeatmap] = useState<RiskHeatmap[]>([]);
  const [selectedFiling, setSelectedFiling] = useState<Filing | null>(null);

  useEffect(() => {
    // Mock data for regulator dashboard
    const mockFilings: Filing[] = [
      {
        filing_id: "F-2025-001",
        entity_id: "fintech_demo",
        jurisdiction: "Ghana",
        report_type: "AML Return",
        status: "Submitted",
        submission_date: "2025-06-05",
        risk_score: 75
      },
      {
        filing_id: "F-2025-002",
        entity_id: "bank_demo",
        jurisdiction: "Nigeria",
        report_type: "KYC Report",
        status: "Under Review",
        submission_date: "2025-06-04",
        risk_score: 45
      },
      {
        filing_id: "F-2025-003",
        entity_id: "insurer_demo",
        jurisdiction: "UAE",
        report_type: "Compliance Certificate",
        status: "Approved",
        submission_date: "2025-06-03",
        risk_score: 20
      }
    ];

    const mockHeatmap: RiskHeatmap[] = [
      { country: "Ghana", risk_level: "medium", filings_count: 15 },
      { country: "Nigeria", risk_level: "high", filings_count: 23 },
      { country: "UAE", risk_level: "low", filings_count: 8 },
      { country: "UK", risk_level: "low", filings_count: 12 },
      { country: "USA", risk_level: "medium", filings_count: 18 }
    ];

    setFilings(mockFilings);
    setHeatmap(mockHeatmap);
    setSelectedFiling(mockFilings[0]);
  }, []);

  const getRiskColor = (score: number) => {
    if (score >= 70) return 'text-red-600 bg-red-100';
    if (score >= 40) return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  const getHeatmapColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      default: return 'bg-green-500';
    }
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
            <span className="text-sm text-gray-500">Regulator Dashboard</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Dashboard Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Regulatory Oversight Dashboard
          </h1>
          <p className="text-xl text-gray-600">
            Real-time monitoring and supervision of compliance activities across jurisdictions
          </p>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Filings", value: "156", change: "+12%", color: "text-blue-600" },
            { label: "Pending Review", value: "23", change: "-5%", color: "text-yellow-600" },
            { label: "Approved Today", value: "8", change: "+15%", color: "text-green-600" },
            { label: "High Risk Alerts", value: "3", change: "-25%", color: "text-red-600" }
          ].map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="text-3xl font-bold mb-2">{metric.value}</div>
              <div className="text-gray-600 text-sm mb-1">{metric.label}</div>
              <div className={`text-sm ${metric.color}`}>{metric.change}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Risk Heatmap */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-2xl font-bold mb-4">Risk Heatmap by Country</h2>
            <div className="space-y-3">
              {heatmap.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded ${getHeatmapColor(item.risk_level)}`}></div>
                    <span className="font-medium">{item.country}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">{item.filings_count} filings</span>
                    <span className={`px-2 py-1 rounded text-xs font-semibold capitalize ${
                      item.risk_level === 'high' ? 'bg-red-100 text-red-700' :
                      item.risk_level === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {item.risk_level}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Filings */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-2xl font-bold mb-4">Recent Filings</h2>
            <div className="space-y-3">
              {filings.map((filing, index) => (
                <div 
                  key={index}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    selectedFiling?.filing_id === filing.filing_id ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedFiling(filing)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="font-medium">{filing.filing_id}</div>
                      <div className="text-sm text-gray-600">{filing.entity_id}</div>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-semibold ${getRiskColor(filing.risk_score)}`}>
                      {filing.risk_score}/100
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">{filing.jurisdiction} • {filing.report_type}</span>
                    <span className={`capitalize ${
                      filing.status === 'Approved' ? 'text-green-600' :
                      filing.status === 'Under Review' ? 'text-yellow-600' :
                      'text-blue-600'
                    }`}>
                      {filing.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Filing Detail */}
        {selectedFiling && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-2xl font-bold mb-4">Filing Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3">Filing Information</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Filing ID:</span>
                    <span className="font-medium">{selectedFiling.filing_id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Entity:</span>
                    <span className="font-medium">{selectedFiling.entity_id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Jurisdiction:</span>
                    <span className="font-medium">{selectedFiling.jurisdiction}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Report Type:</span>
                    <span className="font-medium">{selectedFiling.report_type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className={`font-medium capitalize ${
                      selectedFiling.status === 'Approved' ? 'text-green-600' :
                      selectedFiling.status === 'Under Review' ? 'text-yellow-600' :
                      'text-blue-600'
                    }`}>
                      {selectedFiling.status}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Submitted:</span>
                    <span className="font-medium">{selectedFiling.submission_date}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold mb-3">Risk Assessment</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-600">Overall Risk Score:</span>
                      <span className="font-medium">{selectedFiling.risk_score}/100</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          selectedFiling.risk_score >= 70 ? 'bg-red-500' :
                          selectedFiling.risk_score >= 40 ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${selectedFiling.risk_score}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <h4 className="font-medium mb-2">Automated Evidence</h4>
                    <div className="bg-gray-50 p-3 rounded text-sm">
                      <p>✓ Transaction monitoring complete</p>
                      <p>✓ Policy compliance verified</p>
                      <p>✓ Audit trail generated</p>
                      <p>✓ Watermark applied</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Supervisor Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6"
        >
          <h3 className="text-lg font-bold mb-3">🏛️ Regulator Capabilities</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-semibold mb-2">Real-time Oversight</h4>
              <ul className="space-y-1 text-gray-700">
                <li>• Live filing submissions</li>
                <li>• Automated risk scoring</li>
                <li>• Compliance heatmaps</li>
                <li>• Trend analysis</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Supervisory Tools</h4>
              <ul className="space-y-1 text-gray-700">
                <li>• Evidence verification</li>
                <li>• Audit trail inspection</li>
                <li>• Regulatory reporting</li>
                <li>• Stakeholder notifications</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}