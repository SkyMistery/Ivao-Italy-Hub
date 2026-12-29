import { describe, expect, it } from 'vitest';

import { pastedText, sheetOf, textOfFile } from './standSheet';

const COLUMNS = ['name', 'size', 'excludes', 'note', 'latitude'];

describe('the table of the stands as a sheet', () => {
  it('comes back as it went out: a zero in front, a slash and a coordinate stay text', async () => {
    const rows = [
      ['01', 'C', '12/13 | 101', '', 'N10.500000'],
      ['12/13', '', '', 'a "note"\nin two lines', ''],
    ];

    expect(await textOfFile(await sheetOf(COLUMNS, rows))).toBe(
      [
        'name\tsize\texcludes\tnote\tlatitude',
        '01\tC\t12/13 | 101\t\tN10.500000',
        '12/13\t\t\t"a ""note""\nin two lines"\t',
      ].join('\n'),
    );
  });

  it('is only its header for an airport with no stands', async () => {
    expect(await textOfFile(await sheetOf(COLUMNS, []))).toBe(COLUMNS.join('\t'));
  });

  it('keeps an empty row, so that the rows have the numbers of the sheet', async () => {
    expect(
      await textOfFile(
        await sheetOf(
          ['name', 'size'],
          [
            ['1', 'C'],
            ['', ''],
            ['2', 'D'],
          ],
        ),
      ),
    ).toBe('name\tsize\n1\tC\n\t\n2\tD');
  });

  it('leaves a CSV as it is, whatever sign its notes are full of: the server reads the separator off the header', async () => {
    const text = 'name;note\n101;closed for works, see the chart, from May\n';
    expect(await textOfFile(new Blob([text]))).toBe(text);
  });

  it('reads a text an older spreadsheet wrote', async () => {
    expect(await textOfFile(new Blob([new Uint8Array([0x6e, 0x6f, 0x74, 0x65, 0x0a, 0xe0])]))).toBe(
      'note\nà',
    );
  });

  it('is nothing for a file that is not a sheet', async () => {
    expect(await textOfFile(new Blob([new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0, 1, 2])]))).toBeNull();
    expect(await textOfFile(new Blob([new Uint8Array([1, 0, 2])]))).toBeNull();
  });

  it('quotes only the cells that need it', () => {
    expect(pastedText([['a', null, 'b\tc', 12, undefined]])).toBe('a\t\t"b\tc"\t12\t');
  });
});
