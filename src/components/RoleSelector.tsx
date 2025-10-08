"use client";
import { motion } from "framer-motion";

export default function RoleSelector({ onSelect }: { onSelect: (role: string) => void }) {
  const roles = [
    {
      id: 'fintech',
      title: 'Fintech/SME',
      description: 'Compliance passport and 1-click filing',
      icon: '🚀'
    },
    {
      id: 'regulator',
      title: 'Regulator',
      description: 'Supervisory dashboard and oversight',
      icon: '🏛️'
    },
    {
      id: 'consultant',
      title: 'Consultant',
      description: 'Marketplace and workflow resale',
      icon: '🤝'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      {roles.map((role) => (
        <motion.div
          key={role.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="cursor-pointer"
          onClick={() => onSelect(role.id)}
        >
          <div className="p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-lg transition-all duration-300 bg-white">
            <div className="text-4xl mb-4">{role.icon}</div>
            <h3 className="text-xl font-bold mb-2">{role.title}</h3>
            <p className="text-gray-600">{role.description}</p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Run Demo
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}