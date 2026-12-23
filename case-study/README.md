# The Inversion: from decision requirements to research dashboard

## Problem

The research system needs to answer not just what looks attractive, but what evidence would change that conclusion. The product is a private decision-support tool, not a trading system.

## Documented development

| Date | Existing artifact | What it establishes |
| --- | --- | --- |
| Dec. 20, 2026 | Working PRD, including owner decisions | Defined the decision, research universe, benchmark comparison, evidence standards, independent reviews, return forecasts and release criteria. |
| Dec. 20, 2026 | Owner-decision section of the same PRD | Refined downside comparisons, industry-specific valuation methods and criteria for withholding conclusions. Open design choices remained. |
| Dec. 23, 2026 | Source repository publication | Published the research dashboard, sector screens and watchlist monitor to the private repository. |

These are the dates in the existing records. The initial prompt and separate formally numbered PRD v1/v2 documents were not found in the reviewed repository. The owner-decision section is a refinement of the working PRD, not a separate numbered release.

## Requirements to implementation

| Requirement in the working PRD | Existing implementation or documentation |
| --- | --- |
| Compare the market across industries | Dashboard covering eleven equity sectors and company screens; industry-specific research methods documented. |
| Preserve independent analytical review before synthesis | Python orchestration of research specialists, independent reviewers and a CIO role; bounded context and evidence tracking. |
| Distinguish verified inputs from assumptions | Close-refresh documentation describes independent price checks, filing reconciliation, observation dates and withholding affected listings. |
| Retain review history and prevent incomplete publication | Staged publication, validation, retained snapshots and stale-status handling documented in the close-refresh guide. |
| No autonomous trading | No brokerage orders in scope; research outputs require human review. |

The PRD also specifies benchmark-based scenario forecasts and explicit release acceptance criteria. Their presence in the PRD is not proof that every requirement is implemented or validated. The PRD describes a proposed release gate and unresolved owner choices; the operations guide describes a separate existing scheduled dashboard workflow.

## Actual engineering evidence

The private repository contains Python modules for research, sector screening, dashboard generation, evidence collection and publication, alongside tests covering source handling, monitoring, sector screens and publication. The close-refresh guide records safeguards for missing filings and failed refreshes. The private README provides local test commands and notes which checks require a validated local snapshot.

No production reliability rate, test pass count, live agent transcript or investment result was verified in this portfolio review. None is claimed.

## Source record

Reviewed existing private project artifacts: `PRD-draft.md`, `README.md`, `CLOSE_REFRESH.md`, and the December 23 source publication commit. This public case study summarizes them; the original configuration, financial data, research outputs and source code remain private.

The lesson is that a useful AI system requires a decision definition, evidence standards and controls over publication, not just an impressive model response.
