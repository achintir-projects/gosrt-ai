"use client";
import { motion } from "framer-motion";

export default function AgentStep({ agent, result, isActive = false }: { 
  agent: string; 
  result: string;
  isActive?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`p-4 border rounded-xl shadow-md mb-4 bg-white transition-all duration-300 ${
        isActive ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className={`w-3 h-3 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
        <h3 className="font-bold text-lg">{agent}</h3>
      </div>
      <p className="mt-2 text-gray-700">{result}</p>
    </motion.div>
  );
}