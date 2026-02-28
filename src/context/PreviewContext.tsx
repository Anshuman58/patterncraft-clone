"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { Pattern } from "@/data/patterns";

interface PreviewContextType {
  activePattern: Pattern | null;
  setActivePattern: (pattern: Pattern | null) => void;
  copySuccess: boolean;
  triggerCopySuccess: () => void;
}

const PreviewContext = createContext<PreviewContextType | undefined>(undefined);

export function PreviewProvider({ children }: { children: ReactNode }) {
  const [activePattern, setActivePattern] = useState<Pattern | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);

  const triggerCopySuccess = () => {
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <PreviewContext.Provider value={{ activePattern, setActivePattern, copySuccess, triggerCopySuccess }}>
      {children}
    </PreviewContext.Provider>
  );
}

export function usePreview() {
  const context = useContext(PreviewContext);
  if (context === undefined) {
    throw new Error("usePreview must be used within a PreviewProvider");
  }
  return context;
}
