"use client";

import Link from "next/link";
import { Button } from "./button";

export function Navbar() {
  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl text-primary">
          PulseAI
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="/brand-guidelines" className="text-sm font-medium hover:text-primary transition-colors">
            Brand
          </Link>
          <Button>Get Started</Button>
        </div>
      </div>
    </nav>
  );
}
