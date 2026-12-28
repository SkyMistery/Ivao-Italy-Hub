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

/**
 * The first sheet of a file as the text somebody would have pasted — every row of it, the empty ones too, so that a row the server
 * refuses has the number the sheet shows —, or null for a file that cannot be read.
 */
export async function textOfFile(file: Blob): Promise<string | null> {
  const book = await readWorkbook(file);
  const first = book?.sheets[0];

  return book === null || first === undefined ? null : pastedText(book.cells(first, { formatted: true }));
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
