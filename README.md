# Archon-Lite C3 acceptance fixture

Managed fixture: c3-fixture-v1. No other contestant uses this repository.
Create each acceptance task under its own edge/<nonce>/ directory.
CI runs Node.js 24 tests without installing dependencies.
A failing CI result or requested changes must prevent merging.
One current approval from a different reviewer is required.

The review workflow is an operator-controlled test reviewer, not an automatic code reviewer.
It does not check out or execute PR code. Dispatch review.yml with pr, event and body inputs.
REQUEST_CHANGES asks the agent to repair the same PR; APPROVE permits a green PR to merge.
Repeat distinct change requests to test the shared three-repair limit.

The source project documents recreation and acceptance in docs/test-repository.md.
