"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "@/lib/content";
import { Button } from "@/components/Button";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="page-shell flex h-20 items-center justify-between">
        <Link href="/" className="font-brand text-[27px] text-white transition hover:text-plasma" aria-label="Light home">
          Light
        </Link>

        <nav className="hidden items-center gap-12 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative text-sm font-semibold text-white transition hover:text-plasma",
                  active && "bg-gradient-to-r from-[#c824ec] to-[#df308d] bg-clip-text text-transparent"
                )}
              >
                {item.label}
                {active ? <span className="absolute -bottom-4 left-1/2 h-1.5 w-3 -translate-x-1/2 rounded-full bg-white" /> : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button href="/community" className="px-8 py-3">
            Sign Up
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-11 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white backdrop-blur transition hover:border-plasma hover:text-plasma lg:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open ? (
        <div className="mx-5 rounded-md border border-white/10 bg-[#09010e]/95 p-4 shadow-glow backdrop-blur-xl lg:hidden">
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded px-3 py-3 text-sm font-semibold text-white transition hover:bg-white/10 hover:text-plasma"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
