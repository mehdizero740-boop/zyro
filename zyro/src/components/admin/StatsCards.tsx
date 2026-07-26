import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  valeur: string;
  icon: LucideIcon;
  tendance?: string;
}

export function StatCard({ label, valeur, icon: Icon, tendance }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-zyro-line bg-zyro-gray p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-white/50">{label}</p>
        <Icon className="h-5 w-5 text-zyro-yellow" />
      </div>
      <p className="mt-4 font-display text-3xl font-bold text-white">{valeur}</p>
      {tendance && <p className="mt-1 text-xs text-white/40">{tendance}</p>}
    </div>
  );
}
