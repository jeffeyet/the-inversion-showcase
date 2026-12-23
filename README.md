# The Inversion | AI, Economics and Human Judgment

**Status:** Public research and writing; private supporting research software.

[Connect with Jeff on LinkedIn](https://www.linkedin.com/in/jeffeyet/)

## Problem

When AI makes answers abundant, organizations still need to decide which questions matter, what evidence to trust and who is accountable for decisions. The Inversion explores the economics of that change and how it affects organizational design.

## Applied research project

A related private research application uses specialized research workflows, evidence tracking and independent analytical reviews to support human judgment. It includes a local dashboard, source monitoring, comparison views, tests and reporting. It does not execute trades or autonomously make consequential decisions.

```mermaid
flowchart LR
  A[Research question] --> B[Specialized research]
  B --> C[Evidence and competing interpretations]
  C --> D[Human review]
  D --> E[Research output]
```

The diagram illustrates the intended decision-support workflow; it does not disclose private configuration, financial positions or deployment details.

## Engineering decisions

Keep evidence and interpretation distinct. Surface conflicting information and missing sources. Bound agent context and costs. Preserve the decision maker's responsibility for verification.

## Evaluation and demonstration

[Run the synthetic decision-review demonstration](demo/README.md). Six deterministic logic assertions passed during authoring. The example preserves conflicting reviewer perspectives and applies an explicit human-review gate. The reviewers are simulated, not live LLM agents.

A sanitized example should show a public research question, dated source evidence, conflicting interpretations and how a human reviewer resolves uncertainty. No accuracy metrics, performance results or public interactive dashboard are claimed here.

## My role

Jeff Eyet develops the research questions, writes the public analysis and leads the applied research project. Individual software contributions should be credited when the implementation is published.

[Jeff Eyet's GitHub portfolio](https://github.com/jeffeyet) · [LinkedIn](https://www.linkedin.com/in/jeffeyet/)
