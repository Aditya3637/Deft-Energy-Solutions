/** Minimal RFC 4180 CSV writer: quotes every field, doubles inner quotes, CRLF line ends. */
export function toCsv(header: string[], rows: (string | number | null | undefined)[][]): string {
  const cell = (v: string | number | null | undefined) => `"${v === null || v === undefined ? "" : String(v).replace(/"/g, '""')}"`;
  // A UTF-8 byte-order mark so Excel shows ₹ and dashes correctly.
  return "﻿" + [header, ...rows].map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n";
}

export function csvResponse(body: string, filename: string) {
  return new Response(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `inline; filename="${filename}"`,
    },
  });
}
