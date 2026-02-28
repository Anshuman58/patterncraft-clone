"use client";

import React, { useEffect } from "react";
import { usePreview } from "@/context/PreviewContext";
import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, Check } from "phosphor-react";

export function DynamicBackground() {
  const { activePattern, setActivePattern, copySuccess, triggerCopySuccess } = usePreview();

  useEffect(() => {
    if (activePattern) {
      document.body.classList.add("preview-active");
    } else {
      document.body.classList.remove("preview-active");
    }
  }, [activePattern]);

  const handleCopy = () => {
    if (activePattern) {
      navigator.clipboard.writeText(activePattern.code);
      triggerCopySuccess();
    }
  };

  return (
    <AnimatePresence>
      {activePattern && (
        <>
          {/* Background Layer (Behind everything) */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 -z-10 pointer-events-none"
            style={activePattern.previewStyle}
          >
            {activePattern.objects?.map((obj, i) => (
              <div 
                key={i} 
                className={obj.className} 
                style={{ position: 'absolute', ...obj.style }} 
              />
            ))}
          </motion.div>

          {/* Controls Layer (On top of everything) */}
          <div className="fixed inset-0 z-100 pointer-events-none">
            <div className="absolute top-8 right-8 flex flex-col gap-4 pointer-events-auto">
              {/* Copy Button */}
              <motion.button 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                onClick={handleCopy}
                className="flex items-center gap-3 px-6 py-3 bg-white/90 backdrop-blur-md rounded-2xl border border-brand-gray/10 shadow-premium hover:scale-105 transition-all active:scale-95 group"
              >
                {copySuccess ? (
                  <>
                    <Check className="w-5 h-5 text-brand-green" weight="bold" />
                    <span className="text-sm font-bold text-brand-black">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5 text-brand-gray group-hover:text-brand-black" weight="light" />
                    <span className="text-sm font-bold text-brand-black">Copy Code</span>
                  </>
                )}
              </motion.button>

              {/* Close Button */}
              <motion.button 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                onClick={() => setActivePattern(null)}
                className="p-4 bg-white/90 backdrop-blur-md rounded-2xl border border-brand-gray/10 shadow-premium hover:scale-105 transition-all active:scale-95 text-brand-black flex items-center justify-center self-end"
              >
                <X className="w-6 h-6" weight="bold" />
              </motion.button>
            </div>

            {/* Toast Notification */}
            <AnimatePresence>
              {copySuccess && (
                <motion.div 
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 50, opacity: 0 }}
                  className="fixed bottom-12 left-1/2 -translate-x-1/2 z-100 px-6 py-3 bg-brand-black text-white rounded-2xl shadow-premium flex items-center gap-3"
                >
                  <Check className="w-5 h-5 text-brand-green" weight="bold" />
                  <span className="text-sm font-medium">Code copied to clipboard</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
