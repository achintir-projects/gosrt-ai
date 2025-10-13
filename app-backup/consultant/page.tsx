"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface WorkflowPack {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  features: string[];
  buyers: number;
  rating: number;
}

interface Client {
  id: string;
  name: string;
  industry: string;
  workflow: string;
  status: string;
}

export default function ConsultantPage() {
  const router = useRouter();
  const [workflowPacks, setWorkflowPacks] = useState<WorkflowPack[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedPack, setSelectedPack] = useState<WorkflowPack | null>(null);

  useEffect(() => {
    // Mock workflow packs
    const mockPacks: WorkflowPack[] = [
      {
        id: "AML-001",
        name: "Complete AML Compliance",
        category: "Anti-Money Laundering",
        price: 25000,
        description: "End-to-end AML compliance workflow for financial institutions",
        features: ["Transaction monitoring", "Customer screening", "Regulatory filing", "Audit trail"],
        buyers: 45,
        rating: 4.8
      },
      {
        id: "KYC-001",
        name: "Digital KYC Onboarding",
        category: "Customer Due Diligence",
        price: 15000,
        description: "Automated KYC process for fintechs and digital banks",
        features: ["Document verification", "Risk assessment", "Compliance checks", "Reporting"],
        buyers: 67,
        rating: 4.6
      },
      {
        id: "GDPR-001",
        name: "GDPR Compliance Suite",
        category: "Data Protection",
        price: 20000,
        description: "Comprehensive GDPR compliance for data processors",
        features: ["Data mapping", "Consent management", "Breach notification", "Documentation"],
        buyers: 32,
        rating: 4.9
      },
      {
        id: "SOX-001",
        name: "SOX Control Testing",
        category: "Financial Controls",
        price: 30000,
        description: "Automated SOX compliance testing and reporting",
        features: ["Control assessment", "Testing automation", "Evidence collection", "Management reporting"],
        buyers: 28,
        rating: 4.7
      }
    ];

    const mockClients: Client[] = [
      {
        id: "C001",
        name: "Digital Bank Africa",
        industry: "Banking",
        workflow: "Complete AML Compliance",
        status: "Active"
      },
      {
        id: "C002",
        name: "PayFast Solutions",
        industry: "Fintech",
        workflow: "Digital KYC Onboarding",
        status: "Implementation"
      },
      {
        id: "C003",
        name: "DataTech Ltd",
        industry: "SaaS",
        workflow: "GDPR Compliance Suite",
        status: "Active"
      },
      {
        id: "C004",
        name: "Global Finance Corp",
        industry: "Financial Services",
        workflow: "SOX Control Testing",
        status: "Review"
      }
    ];

    setWorkflowPacks(mockPacks);
    setClients(mockClients);
    setSelectedPack(mockPacks[0]);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-green-600 bg-green-100';
      case 'Implementation': return 'text-blue-600 bg-blue-100';
      case 'Review': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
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
            <span className="text-sm text-gray-500">Consultant Marketplace</span>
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
            Consultant Marketplace
          </h1>
          <p className="text-xl text-gray-600">
            Build, customize, and resell regulatory compliance workflows with GOSRT AI Platform
          </p>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Available Workflows", value: "24", change: "+8", color: "text-blue-600" },
            { label: "Active Clients", value: "156", change: "+23", color: "text-green-600" },
            { label: "Avg. Revenue/Client", value: "$22K", change: "+15%", color: "text-purple-600" },
            { label: "Client Satisfaction", value: "4.8", change: "+0.2", color: "text-yellow-600" }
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Workflow Marketplace */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold mb-4">Workflow Marketplace</h2>
              <div className="space-y-4">
                {workflowPacks.map((pack, index) => (
                  <div 
                    key={index}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedPack?.id === pack.id ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedPack(pack)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-lg">{pack.name}</h3>
                        <p className="text-sm text-gray-600">{pack.category}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-blue-600">${pack.price.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">one-time</div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 mb-3">{pack.description}</p>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>⭐ {pack.rating}</span>
                        <span>👥 {pack.buyers} buyers</span>
                      </div>
                      <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Selected Pack Details */}
          <div className="space-y-6">
            {selectedPack && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h3 className="text-xl font-bold mb-4">{selectedPack.name}</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Features</h4>
                    <ul className="space-y-1 text-sm">
                      {selectedPack.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Pricing</h4>
                    <div className="text-2xl font-bold text-blue-600 mb-1">
                      ${selectedPack.price.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">One-time license fee</div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Your Margin</h4>
                    <div className="bg-green-50 p-3 rounded">
                      <div className="text-lg font-bold text-green-600">40-60%</div>
                      <div className="text-sm text-gray-600">Typical consultant margin</div>
                    </div>
                  </div>
                  
                  <button className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Add to Client Proposal
                  </button>
                </div>
              </motion.div>
            )}

            {/* Active Clients */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold mb-4">Active Clients</h3>
              <div className="space-y-3">
                {clients.map((client, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <div className="font-medium">{client.name}</div>
                        <div className="text-sm text-gray-600">{client.industry}</div>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(client.status)}`}>
                        {client.status}
                      </span>
                    </div>
                    <div className="text-sm text-gray-700">{client.workflow}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Consultant Capabilities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-purple-50 border border-purple-200 rounded-lg p-6"
        >
          <h3 className="text-lg font-bold mb-3">🤝 Consultant Opportunities</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Build & Customize</h4>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Create custom workflows</li>
                <li>• Adapt to local regulations</li>
                <li>• Industry-specific solutions</li>
                <li>• White-label options</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Market & Sell</h4>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Resell to multiple clients</li>
                <li>• Recurring revenue streams</li>
                <li>• Competitive advantage</li>
                <li>• Faster deployment</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Support & Grow</h4>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Ongoing support contracts</li>
                <li>• Training and onboarding</li>
                <li>• Compliance updates</li>
                <li>• Expansion opportunities</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* ROI Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-xl font-bold mb-4">Consultant ROI Example</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Revenue Model</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Workflow License:</span>
                  <span className="font-medium">$25,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Implementation Fee:</span>
                  <span className="font-medium">$15,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Annual Support:</span>
                  <span className="font-medium">$10,000</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold">
                  <span>Total per Client:</span>
                  <span>$50,000</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Your Profit</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Revenue per Client:</span>
                  <span className="font-medium">$50,000</span>
                </div>
                <div className="flex justify-between">
                  <span>GOSRT License Cost:</span>
                  <span className="font-medium">-$20,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Your Margin:</span>
                  <span className="font-medium text-green-600">$30,000</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold text-green-600">
                  <span>Profit Margin:</span>
                  <span>60%</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}