# The Inversion | AI, Economics and Human Judgment

The Inversion explores what happens when AI makes answers abundant and the value of human judgment increases. Alongside the writing, I have developed a private investment research and decision-support application that puts this question into practice.

## What I am building

A local research dashboard that compares eleven equity sectors, tracks company valuations, monitors issuer announcements and filings, and organizes independent analytical reviews. The application supports human research decisions; it does not place trades.

The system uses a Python controller and OpenClaw research agents. Research specialists collect evidence, independent reviewers assess competing interpretations, and a CIO role synthesizes their conclusions. The dashboard separates market data, model assumptions and decisions.

```mermaid
flowchart LR
  A[Market and company evidence] --> B[Research specialists]
  B --> C[Independent reviews]
  C --> D[CIO synthesis]
  D --> E[Dashboard and human review]
```

## Project development

[Read the actual project history and working requirements](case-study/README.md). The case study traces the documented December 20 product requirements to the December 23 repository publication and the existing validation workflow. It does not include a fabricated agent debate or invented performance results.

## My role

I define the research question, requirements and decision criteria, direct development and review the output. The software is AI-assisted; this portfolio does not claim sole authorship of every component.

[Jeff Eyet](https://github.com/jeffeyet) · [LinkedIn](https://www.linkedin.com/in/jeffeyet/)
