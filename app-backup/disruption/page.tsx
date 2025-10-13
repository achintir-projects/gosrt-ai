"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function DisruptionPage() {
  const router = useRouter();

  const comparisonData = [
    {
      aspect: "Time to Compliance",
      statusQuo: { value: "3-6 months", description: "Manual processes, multiple handoffs" },
      gosrt: { value: "3-5 minutes", description: "Automated workflow, instant processing" }
    },
    {
      aspect: "Evidence Generation",
      statusQuo: { value: "Manual documentation", description: "Spreadsheets, word docs, human error" },
      gosrt: { value: "Auto-generated", description: "Digital audit trails, watermarks, immutable" }
    },
    {
      aspect: "Policy Updates",
      statusQuo: { value: "Weeks to implement", description: "Manual review, system updates, testing" },
      gosrt: { value: "Real-time", description: "Live rules, automatic workflow updates" }
    },
    {
      aspect: "Filing Speed",
      statusQuo: { value: "Days to weeks", description: "Data gathering, formatting, submission" },
      gosrt: { value: "Minutes", description: "Pre-filled, validated, instant submission" }
    },
    {
      aspect: "Cost Structure",
      statusQuo: { value: "High fixed costs", description: "Consulting fees, manual labor, maintenance" },
      gosrt: { value: "Scalable pricing", description: "Platform subscription, pay for usage" }
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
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
            <span className="text-sm text-gray-500">Disruption Comparison</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Compliance Disruption: Faster, Cheaper, Safer
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            See how GOSRT AI transforms compliance from a manual, time-consuming process 
            into an automated, efficient, and transparent system.
          </p>
        </motion.div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Status Quo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-8 border-2 border-red-200"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📋</span>
              </div>
              <h2 className="text-3xl font-bold text-red-600 mb-2">Status Quo</h2>
              <p className="text-gray-600">Manual compliance processes</p>
            </div>
            
            <div className="space-y-4">
              {comparisonData.map((item, index) => (
                <div key={index} className="p-4 bg-red-50 rounded-lg">
                  <h3 className="font-semibold text-red-800 mb-1">{item.aspect}</h3>
                  <div className="text-2xl font-bold text-red-600 mb-1">{item.statusQuo.value}</div>
                  <p className="text-sm text-red-700">{item.statusQuo.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* GOSRT */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-8 border-2 border-green-200"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <h2 className="text-3xl font-bold text-green-600 mb-2">GOSRT AI</h2>
              <p className="text-gray-600">Automated compliance platform</p>
            </div>
            
            <div className="space-y-4">
              {comparisonData.map((item, index) => (
                <div key={index} className="p-4 bg-green-50 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-1">{item.aspect}</h3>
                  <div className="text-2xl font-bold text-green-600 mb-1">{item.gosrt.value}</div>
                  <p className="text-sm text-green-700">{item.gosrt.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Timeline Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-8">Time Comparison</h2>
          
          <div className="relative">
            {/* Timeline */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-300"></div>
            
            <div className="space-y-12">
              {/* Status Quo Timeline */}
              <div className="flex items-center">
                <div className="flex-1 text-right pr-8">
                  <div className="text-lg font-semibold text-red-600">Status Quo</div>
                  <div className="text-3xl font-bold text-red-600">3-6 Months</div>
                  <div className="text-gray-600">Manual processes, multiple handoffs</div>
                </div>
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">
                  1
                </div>
                <div className="flex-1 pl-8">
                  <div className="text-sm text-gray-500">Data collection → Manual review → Documentation → Submission</div>
                </div>
              </div>
              
              {/* VS */}
              <div className="flex justify-center">
                <div className="bg-gray-100 px-6 py-2 rounded-full">
                  <span className="text-2xl font-bold text-gray-700">VS</span>
                </div>
              </div>
              
              {/* GOSRT Timeline */}
              <div className="flex items-center">
                <div className="flex-1 text-right pr-8">
                  <div className="text-sm text-gray-500">Upload → Process → Generate → Submit</div>
                </div>
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                  2
                </div>
                <div className="flex-1 pl-8">
                  <div className="text-lg font-semibold text-green-600">GOSRT AI</div>
                  <div className="text-3xl font-bold text-green-600">3-5 Minutes</div>
                  <div className="text-gray-600">Automated workflow, instant processing</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Key Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {[
            {
              title: "90% Time Savings",
              description: "Reduce compliance time from months to minutes",
              icon: "⏱️",
              color: "text-blue-600"
            },
            {
              title: "60% Cost Reduction",
              description: "Eliminate manual labor and consulting fees",
              icon: "💰",
              color: "text-green-600"
            },
            {
              title: "100% Audit Trail",
              description: "Complete, immutable evidence for every decision",
              icon: "📝",
              color: "text-purple-600"
            }
          ].map((benefit, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-xl shadow-lg text-center"
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className={`text-xl font-bold mb-2 ${benefit.color}`}>{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Experience the Disruption?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Choose your role and see GOSRT AI in action
          </p>
          <div className="flex justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/fintech')}
              className="px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Try Fintech Demo
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/regulator')}
              className="px-8 py-4 border-2 border-blue-600 text-blue-600 text-lg font-semibold rounded-lg hover:bg-blue-50 transition-colors"
            >
              View Regulator Dashboard
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}