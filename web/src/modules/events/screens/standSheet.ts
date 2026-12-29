import { cellText, readWorkbook, type SheetCell } from '../../../shared/files/sheet';

/**
 * The table of the stands as a sheet and back (8.3): the server says its columns and its cells, and a spreadsheet opens it. A sheet and
 * not a CSV, because a program that reads a CSV guesses what each cell is, and `01` comes back as `1`: here every cell is text, and stays
 * so while it is corrected. The library is loaded only when somebody downloads one or reads one.
 */
export async function sheetOf(
  columns: readonly string[],
  rows: readonly (readonly string[])[],
): Promise<Blob> {
  const XLSX = await import('xlsx');
  const sheet = XLSX.utils.aoa_to_sheet(
    [columns, ...rows].map((row) => row.map((text) => ({ t: 's' as const, v: text, z: '@' }))),
  );
  sheet['!cols'] = columns.map((_, index) => ({
    wch: Math.min(40, 2 + Math.max(...[columns, ...rows].map((row) => (row[index] ?? '').length))),
  }));

  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, sheet, 'stands');

  return new Blob([XLSX.write(book, { type: 'array', bookType: 'xlsx' }) as ArrayBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
}

/** Rows of cells as a spreadsheet copies them: a tab between two cells, and quotes round one that holds a tab, a quote or a line break. */
export function pastedText(rows: readonly (readonly (SheetCell | undefined)[])[]): string {
  return rows
    .map((row) =>
      row
        .map((cell) => cellText(cell) ?? '')
        .map((text) => (/["\t\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text))
        .join('\t'),
    )
    .join('\n');
}

/** The first bytes of a workbook: a ZIP (XLSX, ODS), a compound file (XLS). Anything else is a text. */
const WORKBOOKS: readonly (readonly number[])[] = [
  [0x50, 0x4b, 0x03, 0x04],
  [0xd0, 0xcf, 0x11, 0xe0],
];

/**
 * A file as the text somebody would have pasted, or null for one that cannot be read.
 *
 * ⚠️ A text — a CSV — goes to the server as it is, as the slots' page does: the server reads the separator off the header, and the library
 * of the sheets guesses it from the sign it finds most, so a note with two commas would split a table of semicolons. Of a workbook, the
 * first sheet: every row of it, the empty ones too, so that a row the server refuses has the number the sheet shows.
 */
export async function textOfFile(file: Blob): Promise<string | null> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (!WORKBOOKS.some((signature) => signature.every((byte, at) => bytes[at] === byte))) {
    return textOf(bytes);
  }

  const book = await readWorkbook(file);
  const first = book?.sheets[0];

  return book === null || first === undefined ? null : pastedText(book.cells(first, { formatted: true }));
}

/** UTF-8 when the bytes are, else what an older spreadsheet writes; nothing for a file with a zero byte, which no text has. */
function textOf(bytes: Uint8Array): string | null {
  // «Unicode text», as a spreadsheet calls it: with its mark, or it would be a file with zero bytes.
  if (bytes[0] === 0xff && bytes[1] === 0xfe) {
    return new TextDecoder('utf-16le').decode(bytes);
  }

  if (bytes.includes(0)) {
    return null;
  }

  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder('windows-1252').decode(bytes);
  }
}

/** A file of the browser's own making, saved by the browser: nothing is uploaded. */
export function saveFile(name: string, file: Blob): void {
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
