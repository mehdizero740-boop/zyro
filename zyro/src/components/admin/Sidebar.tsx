"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Bike,
  BarChart3,
  Euro,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const LIENS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/reservations", label: "Réservations", icon: CalendarDays },
  { href: "/admin/scooters", label: "Scooters", icon: Bike },
  { href: "/admin/clients", label: "Clients", icon: Users },
  { href: "/admin/calendrier", label: "Calendrier", icon: CalendarDays },
  { href: "/admin/statistiques", label: "Statistiques", icon: BarChart3 },
  { href: "/admin/tarifs", label: "Tarifs", icon: Euro },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-zyro-line bg-zyro-gray p-6 lg:flex">
      <div className="mb-10 flex items-center gap-2 font-display text-xl font-bold text-white">
        ZYRO
        <Zap className="h-5 w-5 fill-zyro-yellow text-zyro-yellow" />
        <span className="ml-1 rounded bg-white/10 px-2 py-0.5 text-xs font-normal text-white/50">
          Admin
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {LIENS.map((lien) => {
          const actif = pathname === lien.href;
          return (
            <Link
              key={lien.href}
              href={lien.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition-colors",
                actif
                  ? "bg-zyro-yellow text-zyro-black font-semibold"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              )}
            >
              <lien.icon className="h-4 w-4" />
              {lien.label}
            </Link>
          );
        })}
      </nav>

      <Link href="/" className="text-xs text-white/40 hover:text-white/70">
        ← Retour au site
      </Link>
    </aside>
  );
}
