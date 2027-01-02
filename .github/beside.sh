#!/usr/bin/env bash
# Gets the repositories that the sites read their guides and logos from, beside this one.
set -euo pipefail
cd "$(dirname "$0")/../.."
for repo in js css icons primitives ui router press editor cli; do
  git clone --quiet --depth 1 --branch main "https://github.com/BrishStack/$repo.git"
done
# The site of primitives reads the types from the source, and the one of ui shows the Theme Builder.
(cd primitives && npm ci)
(cd ui && npm ci && npm run builder:build)
# Only the tests need these two.
if [[ "${1:-}" == tests ]]; then
  (cd js && npm ci)
  (cd css && npm ci && npm run build)
fi
