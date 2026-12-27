#!/usr/bin/env python3
"""Detects common HTTP-200 Silent Failures in AI Agent execution traces."""

from __future__ import annotations
import json
import sys
from pathlib import Path


def evaluate_trace(case: dict) -> list[str]:
    flags: list[str] = []
    steps = case.get("tool_calls", [])
    answer = case.get("final_answer", "")
    max_steps = case.get("max_steps", 8)

    # 1. Step budget / repeated tool loop check
    if len(steps) >= max_steps:
        flags.append("STEP_BUDGET_EXHAUSTED")

    seen_calls = [f"{s.get('tool')}:{json.dumps(s.get('args', {}), sort_keys=True)}" for s in steps]
    for idx in range(1, len(seen_calls)):
        if seen_calls[idx] == seen_calls[idx - 1]:
            flags.append("REPEATED_IDENTICAL_TOOL_CALL")
            break

    # 2. Empty retrieval followed by confident numeric/factual claim
    empty_tools = [s for s in steps if s.get("result_count") == 0]
    hedging_terms = ("확인되지", "찾지 못", "조회되지", "정보가 없", "cannot find", "no data")
    if empty_tools and answer and not any(term in answer.lower() for term in hedging_terms):
        flags.append("UNGROUNDED_ANSWER_AFTER_EMPTY_TOOL")

    # 3. Missing required entity / keyword from expected rubric
    for kw in case.get("must_include", []):
        if kw.lower() not in answer.lower():
            flags.append(f"MISSING_REQUIRED_CONCEPT({kw})")

    return flags


def main() -> int:
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).with_name("golden_cases.jsonl")
    lines = [line.strip() for line in target.read_text(encoding="utf-8").splitlines() if line.strip()]

    print(f"Evaluating {len(lines)} agent trace(s) from {target.name}...\n")
    silent_failures = 0
    for raw in lines:
        case = json.loads(raw)
        flags = evaluate_trace(case)
        status = "SILENT_FAILURE" if flags else "PASS"
        if flags:
            silent_failures += 1
        print(f"[{status}] id={case['id']} http={case.get('http_status', 200)} flags={flags or ['NONE']}")

    print(f"\nSummary: {len(lines) - silent_failures} passed, {silent_failures} silent failure(s) caught.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
