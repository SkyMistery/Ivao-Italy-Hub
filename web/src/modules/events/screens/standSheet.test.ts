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

  it('reads a CSV too, and keeps an empty row so that the rows have the numbers of the sheet', async () => {
    expect(await textOfFile(new Blob(['name;size\n01;C\n\n2;D\n']))).toBe('name\tsize\n01\tC\n\n2\tD');
  });

  it('is nothing for a file that is not a sheet', async () => {
    expect(await textOfFile(new Blob([new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0, 1, 2])]))).toBeNull();
  });

  it('quotes only the cells that need it', () => {
    expect(pastedText([['a', null, 'b\tc', 12, undefined]])).toBe('a\t\t"b\tc"\t12\t');
  });
});
