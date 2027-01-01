#!/bin/zsh
# usage: commit-chunk.sh <batch> <chunk>  — gate checks, then commit that chunk's articles and tiles
cd "${0:h}/../.." || exit 1
s=($(awk -v n="$2" '$0 ~ "^## Chunk "n" " {f=1;next} /^## /{f=0} f && /^- rank/' scripts/review-improve/batch$1-chunks.md | grep -o '[a-z0-9-]*-review\.ts' | sed 's/\.ts$//'))
echo "== chunk $2 (${#s})"
scripts/review-improve/verify.sh $s | grep -v ': ok ' | cut -c1-220
files=(); for x in $s; do files+=(src/lib/power-local-llm/articles/$x.ts); t=src/lib/power-local-llm/apps/${x%-review}.ts; [[ -f $t ]] && files+=($t); done
git commit -q -m "content(reviews): batch $1, chunk $2

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>" -- $files 2>&1 | grep -v hint
git log --oneline | head -1
