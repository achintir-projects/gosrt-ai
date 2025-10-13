"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function WrapUpPage() {
  const router = useRouter();

  const keyTakeaways = [
    {
      title: "Compliance in Minutes, Not Months",
      description: "Transform compliance processes from months-long manual efforts to minutes of automated workflows",
      icon: "⚡"
    },
    {
      title: "Your Evidence Writes Itself",
      description: "Auto-generated audit trails with watermarks ensure complete transparency and accountability",
      icon: "📝"
    },
    {
      title: "From Static Rules to Living Compliance",
      description: "Regulatory changes automatically update workflows, keeping you always compliant",
      icon: "🔄"
    },
    {
      title: "Disruption in Compliance",
      description: "Faster, cheaper, and safer compliance for all stakeholders",
      icon: "🚀"
    }
  ];

  const stakeholderBenefits = [
    {
      role: "Fintechs & SMEs",
      benefits: [
        "Rapid market entry with 1-click compliance",
        "Reduced compliance costs by 60%",
        "Focus on product, not paperwork"
      ]
    },
    {
      role: "Financial Institutions",
      benefits: [
        "Automated regulatory filings",
        "Real-time compliance monitoring",
        "Reduced operational risk"
      ]
    },
    {
      role: "Regulators",
      benefits: [
        "Real-time oversight capabilities",
        "Standardized, verifiable submissions",
        "Faster regulatory response"
      ]
    },
    {
      role: "Consultants",
      benefits: [
        "Build and resell compliance workflows",
        "Recurring revenue opportunities",
        "Competitive advantage with automation"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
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
            <span className="text-sm text-gray-500">Demo Wrap-up</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Your Evidence Writes Itself.
          </h1>
          <h2 className="text-4xl font-bold text-blue-600 mb-6">
            Compliance Disruption is Here.
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            You've experienced how GOSRT AI transforms compliance from a manual, time-consuming burden 
            into an automated, efficient, and transparent advantage.
          </p>
        </motion.div>

        {/* Key Takeaways */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {keyTakeaways.map((takeaway, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-lg p-6 text-center"
            >
              <div className="text-4xl mb-4">{takeaway.icon}</div>
              <h3 className="text-lg font-bold mb-3">{takeaway.title}</h3>
              <p className="text-gray-600 text-sm">{takeaway.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Stakeholder Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-8">Benefits for All Stakeholders</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {stakeholderBenefits.map((stakeholder, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 text-blue-600">{stakeholder.role}</h3>
                <ul className="space-y-2">
                  {stakeholder.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Demo Recap */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 border border-blue-200 rounded-xl p-8 mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-6">What You've Experienced</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white">🚀</span>
              </div>
              <h3 className="font-bold mb-2">Fintech Demo</h3>
              <p className="text-sm text-gray-700">AML compliance from upload to filing in minutes</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white">🏛️</span>
              </div>
              <h3 className="font-bold mb-2">Regulator View</h3>
              <p className="text-sm text-gray-700">Real-time oversight and risk monitoring</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-white">🤝</span>
              </div>
              <h3 className="font-bold mb-2">Consultant Marketplace</h3>
              <p className="text-sm text-gray-700">Build, customize, and resell compliance workflows</p>
            </div>
          </div>
        </motion.div>

        {/* ROI Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-8">The Bottom Line</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">90%</div>
              <div className="text-lg font-semibold mb-1">Time Savings</div>
              <div className="text-sm text-gray-600">From months to minutes</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">60%</div>
              <div className="text-lg font-semibold mb-1">Cost Reduction</div>
              <div className="text-sm text-gray-600">Eliminate manual labor</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">100%</div>
              <div className="text-lg font-semibold mb-1">Audit Trail</div>
              <div className="text-sm text-gray-600">Complete evidence trail</div>
            </div>
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Compliance?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join the compliance revolution with GOSRT AI Platform
          </p>
          
          <div className="flex flex-col md:flex-row justify-center gap-4 mb-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
            >
              Request Full Demo
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-blue-600 text-blue-600 text-lg font-semibold rounded-lg hover:bg-blue-50 transition-colors"
            >
              Schedule Consultation
            </motion.button>
          </div>

          <div className="bg-gray-100 rounded-lg p-6 max-w-2xl mx-auto">
            <h3 className="font-bold mb-2">📞 Contact Information</h3>
            <p className="text-gray-700">
              Email: <a href="mailto:demo@gosrt.ai" className="text-blue-600 hover:underline">demo@gosrt.ai</a><br />
              Phone: +1 (555) 123-4567<br />
              Website: <a href="https://gosrt.ai" className="text-blue-600 hover:underline">www.gosrt.ai</a>
            </p>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-16 pt-8 border-t border-gray-200 text-center"
        >
          <p className="text-gray-600">
            © 2025 GOSRT AI Platform. All rights reserved. | 
            <span className="mx-2">|</span>
            Compliance in Minutes, Not Months.
          </p>
        </motion.div>
      </div>
    </div>
  );
}