using IvaoHub.Core.Data.Crud;

namespace IvaoHub.Modules.Events.Staff;

/// <summary>
/// The columns of the sheet of the public slots (design M4 §3.1), as its header names them: the same names, in any order and
/// any case. The first eight are required in the header — the cells of a flight number and of a stand may be empty —, the
/// rotation and the place of a leg in it are not. A column the sheet has and the hub does not know is left alone.
/// </summary>
public static class SlotColumns
{
    public const string Callsign = "callsign";
    public const string FlightNumber = "flight_number";
    public const string AircraftTypes = "aircraft_types";
    public const string DepartureIcao = "departure_icao";
    public const string OffBlockUtc = "off_block_utc";
    public const string ArrivalIcao = "arrival_icao";
    public const string OnBlockUtc = "on_block_utc";
    public const string Stand = "stand";
    public const string Rotation = "rotation";
    public const string Leg = "leg";

    /// <summary>In the order the page shows the header to copy.</summary>
    public static readonly IReadOnlyList<string> Required =
        [Callsign, FlightNumber, AircraftTypes, DepartureIcao, OffBlockUtc, ArrivalIcao, OnBlockUtc, Stand];

    public static readonly IReadOnlyList<string> Optional = [Rotation, Leg];

    /// <summary>The field a refusal of a cell is keyed by: <c>rows[12].aircraft_types</c>, the row as the table numbers it.</summary>
    public static string Field(int row, string column) => PastedTable.Field(row, column);
}

/// <summary>One row of the sheet: its number in the table — the header's row counts, and so does an empty one — and its cells.</summary>
public sealed record SlotSheetRow(int Number, IReadOnlyDictionary<string, string> Cells)
{
    /// <summary>The cell of a column, trimmed; empty when the row has none.</summary>
    public string this[string column] => Cells.TryGetValue(column, out var cell) ? cell : string.Empty;
}

/// <summary>
/// The table of the public slots the staff pasted or loaded (design M4 §3.1, E5): <see cref="PastedTable"/> with the columns of a slot.
/// What a cell says is checked by the load, row by row (<see cref="SlotLoading"/>).
/// </summary>
public sealed class SlotSheet
{
    /// <summary>The field of the whole table, on the form of the page that loads it.</summary>
    public const string TextField = PastedTable.TextField;

    /// <summary>A day of a big event has a few hundred slots (441 at one airport in October 2026).</summary>
    public const int MaxRows = PastedTable.MaxRows;

    private SlotSheet(int headerRow, IReadOnlyList<SlotSheetRow> rows, Refusals problems)
    {
        HeaderRow = headerRow;
        Rows = rows;
        Problems = problems;
    }

    /// <summary>The row of the header in the table: 1, unless empty rows come before it.</summary>
    public int HeaderRow { get; }

    /// <summary>The rows under the header that hold something, in their order.</summary>
    public IReadOnlyList<SlotSheetRow> Rows { get; }

    /// <summary>What stops the table from being read at all: no text, no header, a column missing or twice, no row, too many rows.</summary>
    public Refusals Problems { get; }

    public static SlotSheet Read(string? text)
    {
        var table = PastedTable.Read(text, SlotColumns.Required, SlotColumns.Optional);

        return new SlotSheet(table.HeaderRow, [.. table.Rows.Select(row => new SlotSheetRow(row.Number, row.Cells))], table.Problems);
    }
}
