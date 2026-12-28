import { useTranslation } from 'react-i18next';

import { Notice } from '../../../shared/ui';

import { sheetProblems } from './slotList';

/** What the server refused of a table: what is about the whole of it, then row by row, each cell by the column of the header. */
export function SheetProblems({
  errors,
  columns,
}: {
  errors: Readonly<Record<string, readonly string[]>>;
  /** The columns of the table, in its order: the slots' or the stands'. */
  columns: readonly string[];
}) {
  const { t } = useTranslation();

  return (
    <Notice
      tone="error"
      title={t('events:slots.load.refused')}
      description={
        <ul className="list-disc pl-5">
          {sheetProblems(errors, columns).map((problem) => {
            const said = problem.keys.map((key) => t(key)).join(' ');

            return (
              <li key={`${problem.row ?? 'table'}-${problem.column ?? ''}`}>
                {problem.row === null
                  ? said
                  : t('events:slots.load.cell', { row: problem.row, column: problem.column, said })}
              </li>
            );
          })}
        </ul>
      }
    />
  );
}
