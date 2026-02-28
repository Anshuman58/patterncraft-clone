"use client";

import { motion } from "framer-motion";
import { CaretRight, Plus, Layout, Sparkle } from "phosphor-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
      {/* Pulsating Badge */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-2 px-3 py-1 rounded-full border border-brand-gray/10 bg-white/50 backdrop-blur-sm mb-8"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
        </span>
        <span className="text-xs font-medium text-brand-gray uppercase tracking-wider">New Patterns Added Weekly</span>
        <CaretRight className="w-3 h-3 text-brand-gray" weight="bold" />
      </motion.div>

      {/* Main Title */}
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl"
      >
        <span className="text-gradient">Patterns</span> & Backgrounds
      </motion.h1>

      {/* Description */}
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-lg md:text-xl text-brand-gray max-w-2xl mb-12 leading-relaxed"
      >
        High-quality SVG and CSS patterns for your web projects. 
        Free, open-source, and ready to use in your next design.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col sm:flex-row gap-4 mb-20"
      >
        <button className="px-8 py-3 bg-brand-black text-white rounded-xl font-medium hover:scale-105 transition-transform active:scale-95 shadow-premium">
          Browse Patterns
        </button>
        <button className="px-8 py-3 bg-white text-brand-black border border-brand-gray/10 rounded-xl font-medium hover:bg-gray-50 transition-colors shadow-premium">
          Contribute
        </button>
      </motion.div>

      {/* Feature Cards / Stats Mini */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-4xl"
      >
        <FeatureCard 
          icon={<Plus className="w-5 h-5 text-purple-500" weight="light" />} 
          title="Easy Integration" 
          description="Copy CSS/SVG in one click"
          bg="bg-purple-50"
        />
        <FeatureCard 
          icon={<Layout className="w-5 h-5 text-blue-500" weight="light" />} 
          title="250+ Patterns" 
          description="Growing library of unique designs"
          bg="bg-blue-50"
        />
        <FeatureCard 
          icon={<Sparkle className="w-5 h-5 text-pink-500" weight="light" />} 
          title="Fully Customizable" 
          description="Edit colors and scale easily"
          bg="bg-pink-50"
        />

      </motion.div>
    </section>
  );
}

function FeatureCard({ icon, title, description, bg }: { icon: React.ReactNode, title: string, description: string, bg: string }) {
  return (
    <div className="p-6 rounded-2xl bg-white border border-brand-gray/5 shadow-premium flex flex-col items-center text-center group hover:border-brand-gray/20 transition-all">
      <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <h3 className="font-semibold text-brand-black mb-1">{title}</h3>
      <p className="text-sm text-brand-gray">{description}</p>
    </div>
  );
}
