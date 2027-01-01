#!/bin/bash
# Gate checks for a list of review slugs, run by the orchestrator (not by the writing agent).
cd "$(dirname "$0")/../.." || exit 1
for s in "$@"; do
  f=src/lib/power-local-llm/articles/$s.ts
  t=src/lib/power-local-llm/apps/${s%-review}.ts
  [ -f "$t" ] && ! node -e 'const ts=require("typescript");const r=ts.transpileModule(require("fs").readFileSync(process.argv[1],"utf8"),{reportDiagnostics:true,compilerOptions:{}});process.exit(r.diagnostics.length?1:0)' "$t" && echo "$s: TILE SYNTAX ERROR"
  sw=$(node scripts/status-sweep.mjs $f 2>&1 | grep -o '[0-9]* fail' | head -1)
  cur=$(node scripts/validate-local-currency.mjs $f --strict >/dev/null 2>&1 && echo ok || echo FAIL)
  npx -y tsx@4.21.0 scripts/review-improve/audit.ts $s "$sw" "$cur"
done
