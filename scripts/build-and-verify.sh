#!/usr/bin/env bash

# Keep one implementation of the build and verification workflow.
set -Eeuo pipefail
SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
exec python3 "${SCRIPT_DIR}/build_and_verify.py" "$@"
