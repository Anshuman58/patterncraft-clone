"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Total Patterns", value: "250+" },
  { label: "Community Stars", value: "1.2k" },
  { label: "Downloads", value: "50k+" },
  { label: "Free Forever", value: "100%" },
];

export function Stats() {
  return (
    <div className="w-full border-y border-brand-gray/5 bg-gray-50/30 backdrop-blur-sm px-6 py-8">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center"
          >
            <span className="text-4xl font-bold text-brand-black mb-1 tracking-tight">
              {stat.value}
            </span>
            <span className="text-xs font-medium text-brand-gray uppercase tracking-widest">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
