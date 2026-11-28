import { AppShell } from "@/components/layout/app-shell";

// Demo screens with fixture data: keep them out of search results.
export const metadata = { robots: { index: false, follow: false } };

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
