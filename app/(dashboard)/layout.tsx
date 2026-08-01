import { AppNav } from "@/components/AppNav";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <AppNav />
      <main className="mx-auto max-w-7xl animate-fade-in-up px-6 py-8">{children}</main>
    </div>
  );
}
