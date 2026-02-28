"use client";

import Link from "next/link";
import { Heart } from "phosphor-react";

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-brand-gray/5 bg-white mt-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="text-xl font-bold tracking-tight text-brand-black mb-4">
          patterncraft
        </div>
        <p className="text-brand-gray text-sm mb-8 flex items-center gap-1">
          Crafting beautiful patterns with <Heart className="w-4 h-4 text-red-500" weight="fill" /> by the community
        </p>
        
        <div className="flex gap-8 text-sm font-medium text-brand-gray">
          <Link href="#" className="hover:text-brand-black transition-colors">X</Link>
          <Link href="#" className="hover:text-brand-black transition-colors">GitHub</Link>
          <Link href="#" className="hover:text-brand-black transition-colors">Figma</Link>
          <Link href="#" className="hover:text-brand-black transition-colors">About</Link>
        </div>

        <div className="mt-12 text-xs text-brand-gray/60">
          © {new Date().getFullYear()} Patterncraft. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
