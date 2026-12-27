#!/usr/bin/env python3
"""Minimal OpenTelemetry GenAI Semantic Conventions wrapper (zero-dependency fallback included)."""

from __future__ import annotations
from contextlib import contextmanager
import json
import time
import uuid


class SpanRecord:
    def __init__(self, name: str, trace_id: str, parent_id: str | None = None):
        self.name = name
        self.trace_id = trace_id
        self.span_id = uuid.uuid4().hex[:16]
        self.parent_id = parent_id
        self.start_ns = time.time_ns()
        self.end_ns = 0
        self.attributes: dict = {}

    def set_attribute(self, key: str, value) -> None:
        self.attributes[key] = value

    def finish(self) -> dict:
        self.end_ns = time.time_ns()
        duration_ms = round((self.end_ns - self.start_ns) / 1_000_000, 2)
        return {
            "name": self.name,
            "trace_id": self.trace_id,
            "span_id": self.span_id,
            "parent_id": self.parent_id,
            "duration_ms": duration_ms,
            "attributes": self.attributes,
        }


class GenAITracer:
    """Records `invoke_agent`, `chat`, and `execute_tool` spans with `gen_ai.*` attributes."""

    def __init__(self, agent_name: str, prompt_version: str = "v1.0.0"):
        self.agent_name = agent_name
        self.prompt_version = prompt_version
        self.completed_spans: list[dict] = []

    @contextmanager
    def agent_run(self, user_goal: str):
        trace_id = uuid.uuid4().hex
        span = SpanRecord(f"invoke_agent {self.agent_name}", trace_id=trace_id)
        span.set_attribute("gen_ai.operation.name", "invoke_agent")
        span.set_attribute("gen_ai.agent.name", self.agent_name)
        span.set_attribute("gen_ai.prompt.version", self.prompt_version)
        span.set_attribute("agent.user_goal", user_goal)
        try:
            yield span
        finally:
            self.completed_spans.append(span.finish())

    @contextmanager
    def llm_call(self, parent: SpanRecord, model: str, input_tokens: int, output_tokens: int):
        span = SpanRecord(f"chat {model}", trace_id=parent.trace_id, parent_id=parent.span_id)
        span.set_attribute("gen_ai.operation.name", "chat")
        span.set_attribute("gen_ai.request.model", model)
        span.set_attribute("gen_ai.usage.input_tokens", input_tokens)
        span.set_attribute("gen_ai.usage.output_tokens", output_tokens)
        try:
            yield span
        finally:
            self.completed_spans.append(span.finish())

    @contextmanager
    def tool_call(self, parent: SpanRecord, tool_name: str, arguments: dict):
        span = SpanRecord(f"execute_tool {tool_name}", trace_id=parent.trace_id, parent_id=parent.span_id)
        span.set_attribute("gen_ai.operation.name", "execute_tool")
        span.set_attribute("gen_ai.tool.name", tool_name)
        span.set_attribute("gen_ai.tool.arguments", json.dumps(arguments, ensure_ascii=False))
        try:
            yield span
        finally:
            self.completed_spans.append(span.finish())


if __name__ == "__main__":
    tracer = GenAITracer(agent_name="weather-research-agent", prompt_version="2026.12.1")
    with tracer.agent_run("다음 주 서울 날씨 요약해줘") as root:
        with tracer.llm_call(root, model="gemini-2.5-flash", input_tokens=142, output_tokens=38):
            time.sleep(0.01)
        with tracer.tool_call(root, tool_name="get_weekly_forecast", arguments={"city": "Seoul"}) as tool_span:
            time.sleep(0.01)
            tool_span.set_attribute("gen_ai.tool.result_count", 7)
        root.set_attribute("http.status_code", 200)

    print(json.dumps(tracer.completed_spans, ensure_ascii=False, indent=2))
