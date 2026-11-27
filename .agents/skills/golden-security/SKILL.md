---
name: golden-security
description: >-
  Enterprise AI Defense-in-Depth and Golden Security Standards for GenAI applications.
  Enforces OWASP Top 10 for LLMs (2025/2026), prompt injection fencing, automated PII scrubbing,
  egress secret firewall, and frontend AST XSS defense.
---

# Golden Enterprise AI Security Standard (Antigravity Skill)

This skill instructs all AI agents and developers on how to write bank-grade, secure, production-hardened code for the Gen AI Designathon.

## Golden Rules
1. **Never Trust User Ingress:** Always run user input through `SecurityGuardrails.sanitize_and_fence(input)`.
2. **Never Send Raw PII to External LLMs:** Always mask emails, phone numbers, SSNs, credit cards, and addresses before dispatching requests.
3. **Never Hardcode Secrets:** All secrets, keys, and endpoints MUST reside in `.env` and be retrieved via `app.core.config.settings`.
4. **Never Return Unfiltered Egress:** Always run LLM outputs through `SecurityGuardrails.scan_egress(output)`.
5. **Never Use `dangerouslySetInnerHTML` in Frontend:** Always render LLM markdown via `react-markdown` with `remark-gfm` and strict AST link filtering.

For full architectural blueprints, OWASP LLM matrix, and the live stage pitch script, refer to:
[skills/enterprise_security_guardrails.md](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/skills/enterprise_security_guardrails.md)
