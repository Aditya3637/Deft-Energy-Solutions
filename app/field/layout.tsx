import { FieldShell } from "@/components/layout/field-shell";

// Demo screens with fixture data: keep them out of search results.
export const metadata = { robots: { index: false, follow: false } };

export default function FieldLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <FieldShell title="Field">{children}</FieldShell>;
}
