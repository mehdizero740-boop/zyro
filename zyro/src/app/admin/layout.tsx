import type { Metadata } from "next";
import { Sidebar } from "@/components/admin/Sidebar";

export const metadata: Metadata = {
  title: "Administration",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-zyro-black">
      <Sidebar />
      <div className="lg:pl-64">
        <div className="p-6 lg:p-10">{children}</div>
      </div>
    </div>
  );
}
