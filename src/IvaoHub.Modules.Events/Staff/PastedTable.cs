using System.Globalization;
using System.Text;
using IvaoHub.Core.Data.Crud;

namespace IvaoHub.Modules.Events.Staff;

/// <summary>One row of a pasted table: its number in the table — the header's row counts, and so does an empty one — and its cells by column, trimmed.</summary>
public sealed record PastedRow(int Number, IReadOnlyDictionary<string, string> Cells);

/// <summary>
/// A table the staff pasted or loaded, the slots of an event (E5) or the stands of an airport (phase 8.3): text copied from a
/// spreadsheet, which arrives separated by tabs, or a CSV file — separated by commas, or by the semicolons a spreadsheet writes where
/// the comma is the decimal separator —, with a header. The separator is the header's: a tab, else a semicolon, else a comma (no name
/// of a column holds one). A cell may be quoted, as a spreadsheet quotes one that holds the separator, a quote (written twice) or a line
/// break.
/// <para>It only turns text into rows: what a cell says is checked by whoever loads it, row by row. The rows are numbered as the table
/// numbers them — the header is row 1 when the text starts with it, an empty row counts and is skipped —, so that a refusal of
/// <c>rows[12]</c> is the row 12 the spreadsheet or the file shows.</para>
/// </summary>
public sealed class PastedTable
{
    /// <summary>The field of the whole table, on the form of the page that loads it.</summary>
    public const string TextField = "text";

    /// <summary>A thousand rows is a file of something else.</summary>
    public const int MaxRows = 1000;

    private const char Quote = '"';

    /// <summary>The mark a file saved by a spreadsheet may start with, which is not text.</summary>
    private const char ByteOrderMark = (char)0xFEFF;

    private PastedTable(int headerRow, IReadOnlySet<string> columns, IReadOnlyList<PastedRow> rows, Refusals problems)
    {
        HeaderRow = headerRow;
        Columns = columns;
        Rows = rows;
        Problems = problems;
    }

    /// <summary>The row of the header in the table: 1, unless empty rows come before it.</summary>
    public int HeaderRow { get; }

    /// <summary>The columns the header has, of the ones asked for: a table that leaves one out says nothing of it.</summary>
    public IReadOnlySet<string> Columns { get; }

    /// <summary>The rows under the header that hold something, in their order.</summary>
    public IReadOnlyList<PastedRow> Rows { get; }

    /// <summary>What stops the table from being read at all: no text, no header, a column missing or twice, no row, too many rows.</summary>
    public Refusals Problems { get; }

    /// <summary>The field a refusal of a cell is keyed by: <c>rows[12].aircraft_types</c>, the row as the table numbers it.</summary>
    public static string Field(int row, string column) =>
        string.Create(CultureInfo.InvariantCulture, $"rows[{row}].{column}");

    /// <summary>Reads a table with these columns, named by its header in any order and any case; one it has and nobody asked for is left alone.</summary>
    public static PastedTable Read(string? text, IReadOnlyList<string> required, IReadOnlyList<string> optional)
    {
        ArgumentNullException.ThrowIfNull(required);
        ArgumentNullException.ThrowIfNull(optional);

        var none = new HashSet<string>(StringComparer.Ordinal);
        var problems = new Refusals();
        var records = Records(text ?? string.Empty);
        var header = records.FindIndex(record => !IsEmpty(record.Cells));

        if (header < 0)
        {
            problems.Add(TextField, "errors.required");
            return new PastedTable(0, none, [], problems);
        }

        var headerRow = records[header].Number;
        var columns = records[header].Cells.Select(name => name.Trim().ToLowerInvariant()).ToList();

        foreach (var column in required.Concat(optional))
        {
            var count = columns.Count(name => name == column);
            if (count == 0 && required.Contains(column))
            {
                problems.Add(Field(headerRow, column), "events:errors.sheetColumnMissing");
            }
            else if (count > 1)
            {
                problems.Add(Field(headerRow, column), "events:errors.sheetColumnTwice");
            }
        }

        if (!problems.IsEmpty)
        {
            return new PastedTable(headerRow, none, [], problems);
        }

        var known = required.Concat(optional).Where(columns.Contains).ToHashSet(StringComparer.Ordinal);
        var rows = records
            .Skip(header + 1)
            .Where(record => !IsEmpty(record.Cells))
            .Select(record => new PastedRow(
                record.Number,
                columns
                    .Select((name, index) => (name, index))
                    .Where(column => known.Contains(column.name))
                    .ToDictionary(
                        column => column.name,
                        column => column.index < record.Cells.Count ? record.Cells[column.index].Trim() : string.Empty,
                        StringComparer.Ordinal)))
            .ToList();

        if (rows.Count == 0)
        {
            problems.Add(TextField, "events:errors.sheetEmpty");
        }
        else if (rows.Count > MaxRows)
        {
            problems.Add(TextField, "events:errors.sheetTooLong");
        }

        return new PastedTable(headerRow, known, problems.IsEmpty ? rows : [], problems);
    }

    private static bool IsEmpty(IReadOnlyList<string> cells) => cells.All(string.IsNullOrWhiteSpace);

    /// <summary>
    /// The records of the text, each with its number in the table and its cells as written: a line break inside quotes is part
    /// of its cell, any other ends the record. A quote opens a quoted cell only at its start, and after the closing one the rest of
    /// the cell is kept as written: a table is read as it was meant, not refused for a stray quote.
    /// </summary>
    private static List<(int Number, IReadOnlyList<string> Cells)> Records(string text)
    {
        text = text.TrimStart(ByteOrderMark);
        var separator = Separator(text);
        var records = new List<(int Number, IReadOnlyList<string> Cells)>();
        var cells = new List<string>();
        var cell = new StringBuilder();
        var quoted = false;
        var startOfCell = true;

        void EndCell()
        {
            cells.Add(cell.ToString());
            cell.Clear();
            startOfCell = true;
        }

        void EndRecord()
        {
            EndCell();
            records.Add((records.Count + 1, cells));
            cells = [];
        }

        for (var index = 0; index < text.Length; index++)
        {
            var character = text[index];

            if (quoted)
            {
                if (character != Quote)
                {
                    cell.Append(character);
                }
                else if (index + 1 < text.Length && text[index + 1] == Quote)
                {
                    cell.Append(Quote);
                    index++;
                }
                else
                {
                    quoted = false;
                }

                continue;
            }

            switch (character)
            {
                case Quote when startOfCell:
                    quoted = true;
                    startOfCell = false;
                    break;
                case '\r' when index + 1 < text.Length && text[index + 1] == '\n':
                    break;
                case '\r' or '\n':
                    EndRecord();
                    break;
                default:
                    if (character == separator)
                    {
                        EndCell();
                    }
                    else
                    {
                        cell.Append(character);
                        startOfCell = startOfCell && char.IsWhiteSpace(character);
                    }

                    break;
            }
        }

        // The last line, unless the text ended with its line break.
        if (cells.Count > 0 || cell.Length > 0 || quoted)
        {
            EndRecord();
        }

        return records;
    }

    /// <summary>The separator of the header line — the first one with something in it —: a tab, else a semicolon, else a comma.</summary>
    private static char Separator(string text)
    {
        var header = text.Split('\n').FirstOrDefault(line => !string.IsNullOrWhiteSpace(line)) ?? string.Empty;

        return header.Contains('\t', StringComparison.Ordinal) ? '\t'
            : header.Contains(';', StringComparison.Ordinal) ? ';'
            : ',';
    }
}
