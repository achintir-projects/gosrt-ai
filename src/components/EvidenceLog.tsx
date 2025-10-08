"use client";
import { motion } from "framer-motion";

export default function EvidenceLog({ evidence }: { evidence: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-gray-50 border rounded-lg p-4"
    >
      <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
        Evidence Log
      </h3>
      <div className="space-y-2">
        <p><strong>Evidence ID:</strong> {evidence.evidence_id}</p>
        <p><strong>Organization:</strong> {evidence.org_id}</p>
        <p><strong>Timestamp:</strong> {new Date(evidence.timestamp).toLocaleString()}</p>
        
        <div className="mt-3">
          <h4 className="font-semibold mb-2">Actions:</h4>
          {evidence.actions.map((action: any, index: number) => (
            <div key={index} className="flex items-center gap-2 py-1">
              <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
              <span className="text-sm"><strong>{action.agent}:</strong> {action.result}</span>
            </div>
          ))}
        </div>
        
        <div className="mt-3 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs">
          <strong>Watermark:</strong> {evidence.watermark}
        </div>
      </div>
    </motion.div>
  );
}