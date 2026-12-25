#!/usr/bin/env bash
# Whether a change needs the suites that open a browser (note decisions/2026-12-25-la-ci-in-parallelo.md).
#
# Reads the names of the changed files from standard input, one per line, and prints "true" or "false".
#
# "false" only when there is at least one file and every one of them is under docs/internal/: the internal
# documents, which no code, no test and no package reads. Everything else is "true": the public documents
# too (docs/*.md describe contracts), and an empty list, which means that the list could not be made. When
# in doubt, everything runs.
#
# Usage: git diff --name-only --no-renames <base> <head> | bash .github/scripts/browser-scope.sh
#        (--no-renames: a file moved out of docs/internal/ has to show where it went)

set -euo pipefail

files=0
elsewhere=0

while IFS= read -r file || [[ -n $file ]]; do
  [[ -z $file ]] && continue
  files=$((files + 1))
  [[ $file == docs/internal/* ]] || elsewhere=$((elsewhere + 1))
done

if ((files > 0 && elsewhere == 0)); then
  echo false
else
  echo true
fi
