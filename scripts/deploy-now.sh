#!/usr/bin/env bash
# Forced deploy: skips the 3-hour gap. Only when the owner asks to force it.
exec bash "$(dirname "${BASH_SOURCE[0]}")/deploy.sh" --force "$@"
