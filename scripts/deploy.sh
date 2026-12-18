#!/usr/bin/env bash
# Ship everything currently on origin/main as ONE production build.
# Pushes never deploy by themselves (see scripts/vercel-ignore-build-step.sh);
# this pushes an empty commit tagged [force-deploy], which Vercel builds.
# Minimum 3 hours between production builds (owner rule 2026-12-12, cost).
# --force skips the gap; use it only when the owner asks to force the deploy.
# Usage: scripts/deploy.sh [--force] ["optional note"]
set -euo pipefail
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TMP="/tmp/pq-deploy-$$"
MIN_GAP=$((3 * 60 * 60))
FORCE=0
if [ "${1:-}" = "--force" ]; then FORCE=1; shift; fi
git -C "$REPO" fetch -q origin main
LAST=$(git -C "$REPO" log origin/main -1 --fixed-strings --grep='[force-deploy]' --format=%ct)
if [ "$FORCE" = 0 ] && [ -n "$LAST" ]; then
  WAIT=$((LAST + MIN_GAP - $(date +%s)))
  if [ "$WAIT" -gt 0 ]; then
    echo "NOT deployed: the last production build was triggered less than 3 hours ago." >&2
    echo "Next one allowed in $(((WAIT + 59) / 60)) min. Merged work stays on main." >&2
    echo "Urgent (owner asked to force it): scripts/deploy.sh --force" >&2
    exit 1
  fi
fi
GAP_FLAG=""
if [ "$FORCE" = 1 ]; then GAP_FLAG=" [force-gap]"; fi
git -C "$REPO" worktree add -q -b "tmp/deploy-$$" "$TMP" origin/main
trap 'git -C "$REPO" worktree remove --force "$TMP" >/dev/null 2>&1; git -C "$REPO" branch -D "tmp/deploy-$$" >/dev/null 2>&1' EXIT
git -C "$TMP" commit -q --allow-empty --no-verify -m "chore: [force-deploy] ship ${1:-all merged work}${GAP_FLAG}"
git -C "$TMP" push -q origin "HEAD:main"
echo "Deploy triggered for $(git -C "$TMP" rev-parse --short HEAD). One production build will run."
