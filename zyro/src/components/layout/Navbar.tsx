"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/conditions", label: "Conditions" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-zyro-black/90 backdrop-blur-md border-b border-zyro-line"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-white">
          ZYRO
          <Zap className="h-5 w-5 fill-zyro-yellow text-zyro-yellow" />
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-sans text-sm uppercase tracking-wider text-white/80 transition-colors hover:text-zyro-yellow",
                pathname === link.href && "text-zyro-yellow"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/reservation"
            className="rounded-full bg-zyro-yellow px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-zyro-black transition-transform hover:scale-105"
          >
            Réserver
          </Link>
        </div>

        <button
          aria-label="Ouvrir le menu"
          className="text-white md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-zyro-black md:hidden"
          >
            <div className="flex flex-col gap-6 px-6 pb-8 pt-2">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-sans text-lg uppercase tracking-wide text-white/90"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/reservation"
                onClick={() => setOpen(false)}
                className="rounded-full bg-zyro-yellow px-6 py-4 text-center font-display text-sm font-semibold uppercase tracking-wider text-zyro-black"
              >
                Réserver
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
