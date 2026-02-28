"use client";

import { useState } from "react";
import { MagnifyingGlass, Funnel, Star, Eye, Copy, Heart, Check } from "phosphor-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePreview } from "@/context/PreviewContext";

import { PATTERNS, Pattern } from "@/data/patterns";

const categories = ["All", "Geometric", "Gradients", "Decorative", "Animated"];

export function PatternLibrary() {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  
  const filteredPatterns = PATTERNS.filter((pattern) => {
    const matchesCategory = activeTab === "All" || pattern.category === activeTab;
    const matchesSearch = pattern.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto w-full">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <MagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-gray" weight="light" />
          <input 
            type="text" 
            placeholder="Search patterns..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-brand-gray/10 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue/40 transition-all shadow-sm"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === category 
                  ? "bg-brand-black text-white shadow-premium" 
                  : "bg-white text-brand-gray border border-brand-gray/10 hover:border-brand-gray/30"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Pattern Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredPatterns.map((pattern) => (
            <PatternCard key={pattern.id} pattern={pattern} />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}

function PatternCard({ pattern }: { pattern: Pattern }) {
  const [isLiked, setIsLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const { setActivePattern, triggerCopySuccess } = usePreview();

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(pattern.code);
    setCopied(true);
    triggerCopySuccess();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="group relative rounded-3xl overflow-hidden border border-brand-gray/5 bg-white shadow-premium aspect-[4/3] flex flex-col"
    >
      {/* Pattern Preview */}
      <div className="relative flex-1 bg-gray-50 overflow-hidden">
        {/* Dynamic Pattern Rendering */}
        <div 
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-110" 
          style={pattern.previewStyle}
        >
          {pattern.objects?.map((obj, i) => (
            <div 
              key={i} 
              className={obj.className} 
              style={{ position: 'absolute', ...obj.style }} 
            />
          ))}
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]">
          <button 
            onClick={() => setActivePattern(pattern)}
            className="flex items-center gap-2 px-4 py-2 bg-white text-brand-black rounded-xl text-sm font-semibold shadow-lg hover:scale-105 transition-transform"
          >
            <Eye className="w-4 h-4" weight="light" /> Preview
          </button>
          <button 
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 bg-white text-brand-black rounded-xl text-sm font-semibold shadow-lg hover:scale-105 transition-transform"
          >
            {copied ? (
              <Check className="w-4 h-4 text-brand-green" weight="bold" />
            ) : (
              <Copy className="w-4 h-4" weight="light" />
            )}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        {/* Top Actions */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className={`p-2 rounded-full backdrop-blur-md transition-all ${
              isLiked ? "bg-red-50 text-red-500" : "bg-white/80 text-brand-gray hover:text-red-500"
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} weight={isLiked ? "fill" : "light"} />
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="p-5 flex items-center justify-between border-t border-brand-gray/5 bg-white">
        <div>
          <h4 className="font-semibold text-brand-black text-sm">{pattern.name}</h4>
          <p className="text-xs text-brand-gray">{pattern.category} • {pattern.type.toUpperCase()}</p>
        </div>
        <div className="flex -space-x-2">
          <div className="w-6 h-6 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-[10px] font-bold">P</div>
          <div className="w-6 h-6 rounded-full border-2 border-white bg-pink-100 flex items-center justify-center text-[10px] font-bold">C</div>
        </div>
      </div>
    </motion.div>
  );
}
