export async function extractPdfTextFirstPages(fileBytes: Uint8Array, maxPages = 15) {
  type PdfParseResult = { text?: string; numpages?: number };
  type PdfParseFn = (data: Buffer, options?: { max?: number }) => Promise<PdfParseResult>;

  const mod: unknown = await import("pdf-parse");
  const pdfParse: PdfParseFn | null =
    mod && typeof mod === "object" && "default" in mod && typeof (mod as { default?: unknown }).default === "function"
      ? ((mod as { default: unknown }).default as PdfParseFn)
      : typeof mod === "function"
        ? (mod as PdfParseFn)
        : null;

  if (!pdfParse) {
    throw new Error("PDF parser module not available.");
  }

  const data = await pdfParse(Buffer.from(fileBytes), { max: maxPages });

  return {
    text: (data.text ?? "").trim(),
    pageCount: data.numpages ?? null,
  };
}

