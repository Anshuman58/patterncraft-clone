"use client";

import Link from "next/link";
import { X, GithubLogo } from "phosphor-react";
import { motion } from "framer-motion";

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative z-50 flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full"
    >
      <div className="flex items-center gap-2">
        <Link href="/" className="text-xl font-bold tracking-tight text-brand-black">
          patterncraft
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <Link 
          href="https://twitter.com" 
          target="_blank"
          className="p-2 rounded-full hover:bg-gray-100 transition-colors text-brand-gray hover:text-brand-black"
        >
          <X className="w-5 h-5" weight="light" />
        </Link>
        <Link 
          href="https://github.com" 
          target="_blank"
          className="p-2 rounded-full hover:bg-gray-100 transition-colors text-brand-gray hover:text-brand-black"
        >
          <GithubLogo className="w-5 h-5" weight="light" />
        </Link>
      </div>
    </motion.nav>
  );
}
