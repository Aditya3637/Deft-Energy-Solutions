/** GET: the Excel file for a dataset, only with a valid access cookie. */
import ExcelJS from "exceljs";
import { cookies } from "next/headers";

import { ACCESS_COOKIE, verify } from "@/lib/data-access";
import { isDatasetSlug, sheetFor } from "@/lib/datasets";

export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const origin = new URL(req.url).origin;
  if (!isDatasetSlug(slug)) return new Response("Not found", { status: 404 });
  const jar = await cookies();
  if (!verify<{ email: string }>(jar.get(ACCESS_COOKIE)?.value)) {
    return Response.redirect(`${origin}/data/?access=needed&want=${slug}#get-access`, 303);
  }

  const s = sheetFor(slug);
  const wb = new ExcelJS.Workbook();
  wb.creator = "Deft Power Solutions";
  const ws = wb.addWorksheet(s.name, { views: [{ state: "frozen", ySplit: 4 }] });
  ws.addRow([s.title]).font = { bold: true, size: 14 };
  ws.addRow([s.note]).font = { italic: true, size: 9, color: { argb: "FF5B6670" } };
  ws.addRow([`Prepared by Deft Power Solutions, deftpowersolutions.com. Cite as: Deft Power Solutions, "${s.title}". Questions or a free bill audit: WhatsApp +91 98373 73637.`]).font = { size: 9, color: { argb: "FF17694C" } };
  const head = ws.addRow(s.header);
  head.font = { bold: true, color: { argb: "FFFFFFFF" } };
  head.eachCell((c) => {
    c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF172430" } };
    c.alignment = { vertical: "middle", wrapText: true };
  });
  for (const r of s.rows) ws.addRow(r.map((v) => (v === null || v === undefined ? "" : v)));
  ws.autoFilter = { from: { row: 4, column: 1 }, to: { row: 4, column: s.header.length } };
  s.header.forEach((h, i) => {
    const longest = Math.max(h.length, ...s.rows.slice(0, 400).map((r) => String(r[i] ?? "").length));
    ws.getColumn(i + 1).width = Math.min(Math.max(10, longest + 2), 60);
  });
  const buf = await wb.xlsx.writeBuffer();
  return new Response(buf as ArrayBuffer, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="deft-power-${slug}.xlsx"`,
      "Cache-Control": "private, no-store",
    },
  });
}
