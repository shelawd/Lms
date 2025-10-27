import { NextResponse } from "next/server";
import PDFDocument from "pdfkit";

export async function POST(req: Request) {
  const { name, course } = await req.json();

  const doc = new PDFDocument();
  let chunks: Buffer[] = [];
  doc.on("data", (chunk) => chunks.push(chunk));
  doc.on("end", () => {});

  doc.fontSize(24).text("Certificate of Completion", { align: "center" });
  doc.moveDown();
  doc.fontSize(18).text(`${name}`, { align: "center" });
  doc.text(`has successfully completed the course: ${course}`, { align: "center" });
  doc.end();

  const buffer = Buffer.concat(chunks);
  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=certificate.pdf`,
    },
  });
}
