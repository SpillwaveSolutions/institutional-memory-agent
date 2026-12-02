#!/usr/bin/env bash
# Fetch project-knowledge-capture (Rick's second brain) at a pinned commit into .vendor/.
# Override with PKC_HOME=/path/to/your/checkout to use your own copy instead.
set -euo pipefail
cd "$(dirname "$0")/.."
PKC_REF="${PKC_REF:-92fac9a5bf5278f8598566031daa56fba77762bc}"
DEST=".vendor/project-knowledge-capture"
if [[ -n "${PKC_HOME:-}" ]]; then echo "Using PKC_HOME=$PKC_HOME"; exit 0; fi
if [[ ! -d "$DEST/.git" ]]; then
  git clone --quiet https://github.com/SpillwaveSolutions/project-knowledge-capture "$DEST"
fi
git -C "$DEST" fetch --quiet origin "$PKC_REF" 2>/dev/null || true
git -C "$DEST" checkout --quiet "$PKC_REF"
echo "project-knowledge-capture at $(git -C "$DEST" rev-parse --short HEAD) in $DEST"
