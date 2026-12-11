#!/bin/sh
# Checks that design-a/ is exactly the frozen Design A (git tag "design-a").
cd "$(git rev-parse --show-toplevel)" || exit 1
fail=0
git ls-tree refs/tags/design-a | awk '$4 ~ /\.html$/ {print $3, $4}' | sort -k2 > .verify_a.tmp
git ls-tree HEAD:design-a | awk '{print $3, $4}' | sort -k2 > .verify_b.tmp
if diff -q .verify_a.tmp .verify_b.tmp >/dev/null; then echo "OK   committed design-a/ matches tag design-a ($(wc -l < .verify_a.tmp) files)"; else echo "FAIL committed design-a/ differs from tag design-a"; diff .verify_a.tmp .verify_b.tmp; fail=1; fi
rm -f .verify_a.tmp .verify_b.tmp
if git diff --quiet HEAD -- design-a && [ -z "$(git ls-files --others --exclude-standard design-a)" ]; then echo "OK   no local edits or extra files in design-a/"; else echo "FAIL design-a/ has local changes:"; git status --short design-a; fail=1; fi
exit $fail
