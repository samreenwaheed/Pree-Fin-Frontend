// utils/exportHelpers.js
//
// Generic export utility used by every report controller.
// Converts an array of row objects into a downloadable PDF, Excel, or CSV file
// and streams it directly to the HTTP response.
//
// Install required packages first:
//   npm install pdfkit exceljs json2csv

const PDFDocument = require("pdfkit");
const ExcelJS = require("exceljs");
const { Parser } = require("json2csv");

/**
 * Streams a PDF report to the response.
 * @param {Response} res - Express response object
 * @param {string} title - Report title shown at top of PDF
 * @param {string[]} columns - Column keys (must match keys in each row object)
 * @param {Array<Object>} rows - Data rows
 */
function streamPDF(res, title, columns, rows) {
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${sanitizeFilename(title)}.pdf"`
  );

  const doc = new PDFDocument({ margin: 40, size: "A4" });
  doc.pipe(res);

  // ── Header ──────────────────────────────────────────────────────────────
  doc.fontSize(18).font("Helvetica-Bold").text(title, { align: "center" });
  doc.moveDown(0.3);
  doc
    .fontSize(9)
    .font("Helvetica")
    .fillColor("gray")
    .text(`Generated: ${new Date().toLocaleString()}`, { align: "center" });
  doc.moveDown(1.5);
  doc.fillColor("black");

  if (rows.length === 0) {
    doc.fontSize(11).text("No data available for the selected range.", {
      align: "center",
    });
    doc.end();
    return;
  }

  // ── Table layout ────────────────────────────────────────────────────────
  const startX = 40;
  const tableWidth = doc.page.width - 80;
  const colWidth = tableWidth / columns.length;
  let y = doc.y;

  const drawHeaderRow = () => {
    doc.font("Helvetica-Bold").fontSize(9).fillColor("white");
    doc
      .rect(startX, y, tableWidth, 20)
      .fill("#1D9E75");
    doc.fillColor("white");
    columns.forEach((col, i) => {
      doc.text(formatHeader(col), startX + i * colWidth + 4, y + 5, {
        width: colWidth - 8,
        align: "left",
      });
    });
    doc.fillColor("black");
    y += 22;
  };

  drawHeaderRow();

  // ── Table rows ──────────────────────────────────────────────────────────
  doc.font("Helvetica").fontSize(8.5);
  rows.forEach((row, idx) => {
    if (y > doc.page.height - 60) {
      doc.addPage();
      y = 40;
      drawHeaderRow();
      doc.font("Helvetica").fontSize(8.5);
    }

    // Zebra striping for readability
    if (idx % 2 === 0) {
      doc.rect(startX, y - 2, tableWidth, 18).fill("#F7F7F5");
      doc.fillColor("black");
    }

    columns.forEach((col, i) => {
      const value = formatCellValue(row[col]);
      doc.text(value, startX + i * colWidth + 4, y, {
        width: colWidth - 8,
        align: "left",
      });
    });
    y += 18;
  });

  // ── Footer ──────────────────────────────────────────────────────────────
  doc
    .fontSize(8)
    .fillColor("gray")
    .text(`Total records: ${rows.length}`, startX, doc.page.height - 40);

  doc.end();
}

/**
 * Streams an Excel (.xlsx) report to the response.
 * @param {Response} res
 * @param {string} title
 * @param {string[]} columns
 * @param {Array<Object>} rows
 */
async function streamExcel(res, title, columns, rows) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Pree Fin";
  workbook.created = new Date();

  const sheet = workbook.addWorksheet(title.substring(0, 28)); // Excel sheet name limit = 31 chars

  sheet.columns = columns.map((col) => ({
    header: formatHeader(col),
    key: col,
    width: 22,
  }));

  // Style header row
  const headerRow = sheet.getRow(1);
  headerRow.font = { bold: true, color: { argb: "FFFFFFFF" } };
  headerRow.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF1D9E75" },
  };
  headerRow.alignment = { vertical: "middle", horizontal: "left" };
  headerRow.height = 22;

  // Add data rows
  rows.forEach((row, idx) => {
    const addedRow = sheet.addRow(row);
    if (idx % 2 === 0) {
      addedRow.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFF7F7F5" },
      };
    }
  });

  // Freeze header row
  sheet.views = [{ state: "frozen", ySplit: 1 }];

  // Auto-filter
  if (rows.length > 0) {
    sheet.autoFilter = {
      from: { row: 1, column: 1 },
      to: { row: 1, column: columns.length },
    };
  }

  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${sanitizeFilename(title)}.xlsx"`
  );

  await workbook.xlsx.write(res);
  res.end();
}

/**
 * Streams a CSV report to the response.
 * @param {Response} res
 * @param {string} title
 * @param {string[]} columns
 * @param {Array<Object>} rows
 */
function streamCSV(res, title, columns, rows) {
  try {
    const fields = columns.map((col) => ({
      label: formatHeader(col),
      value: col,
    }));

    const parser = new Parser({ fields });
    const csv = parser.parse(rows);

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${sanitizeFilename(title)}.csv"`
    );
    // BOM added so Excel opens UTF-8 CSVs correctly on Windows
    res.status(200).send("\uFEFF" + csv);
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "CSV generation failed",
      error: err.message,
    });
  }
}

/**
 * Master dispatcher — call this from any controller function.
 * @param {Response} res
 * @param {'json'|'pdf'|'excel'|'csv'} format
 * @param {string} title
 * @param {string[]} columns
 * @param {Array<Object>} rows
 */
async function exportReport(res, format, title, columns, rows) {
  switch (format) {
    case "pdf":
      return streamPDF(res, title, columns, rows);
    case "excel":
      return streamExcel(res, title, columns, rows);
    case "csv":
      return streamCSV(res, title, columns, rows);
    case "json":
    default:
      return res.status(200).json({
        success: true,
        title,
        count: rows.length,
        generated_at: new Date().toISOString(),
        data: rows,
      });
  }
}

// ── Internal helpers ──────────────────────────────────────────────────────

/** Converts snake_case / camelCase column keys into readable headers. */
function formatHeader(col) {
  return col
    .replace(/_/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Safely converts any cell value to a display string. */
function formatCellValue(value) {
  if (value === null || value === undefined) return "-";
  if (value instanceof Date) return value.toLocaleDateString();
  if (typeof value === "number") return value.toLocaleString();
  return String(value);
}

/** Removes characters that are unsafe in a filename. */
function sanitizeFilename(title) {
  return title.replace(/[^a-z0-9]/gi, "_");
}

module.exports = {
  exportReport,
  streamPDF,
  streamExcel,
  streamCSV,
};