"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ROIWidget() {
  const [ftes, setFtes] = useState(3);
  const [fines, setFines] = useState(2);
  const [roi, setRoi] = useState(0);
  const [payback, setPayback] = useState(0);

  const calculateROI = async () => {
    const response = await fetch('/api/roi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ftes_redeployed: ftes, fines_avoided: fines })
    });
    const data = await response.json();
    setRoi(data.roi);
    setPayback(data.payback_period);
  };

  const exportPDF = async () => {
    // Mock PDF export - in real implementation would use jsPDF
    alert('ROI Summary PDF would be exported here');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border rounded-xl p-6 shadow-lg"
    >
      <h3 className="text-2xl font-bold mb-6 text-center">ROI Calculator</h3>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">
            FTEs Redeployed: {ftes}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={ftes}
            onChange={(e) => setFtes(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">
            Fines Avoided: {fines}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={fines}
            onChange={(e) => setFines(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
        
        <button
          onClick={calculateROI}
          className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Calculate ROI
        </button>
        
        {roi > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-green-50 border border-green-200 rounded-lg p-4"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{roi}%</div>
              <div className="text-sm text-gray-600">Annual ROI</div>
              <div className="mt-2 text-lg font-semibold">Payback: {payback} months</div>
            </div>
            <button
              onClick={exportPDF}
              className="mt-4 w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
            >
              Export ROI Summary PDF
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}