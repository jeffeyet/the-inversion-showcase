# Demonstration: should an AI workflow pilot expand?

**Synthetic teaching fixture, not an actual customer engagement or live agent run.** The two reviewers below are simulated rule-based perspectives. This standalone JavaScript example demonstrates the decision gate, evidence references and preservation of disagreement, not the production agent implementation.

## Run locally

Requires Node.js. No API keys, internet access or dependencies.

```sh
node demo/pilot-review.js
```

## Research question

Should a company expand an AI-assisted document review pilot? Require at least five minutes of net time savings per case and no increase in material error rate. These thresholds are illustrative, not validated organizational policy.

| Evidence | Baseline | Pilot |
| --- | --- | --- |
| Processing time | 20 min | 10 min |
| Additional human review | 0 min | 8 min |
| Material errors | 1/20 (5%) | 3/20 (15%) |

The productivity perspective sees two minutes of savings. The quality perspective finds deterioration. The evidence does not meet the expansion gate. A human should investigate the errors and run a new pilot; the sample is too small to establish generalizable effectiveness.

## Evaluation

All six deterministic assertions passed during authoring using the same JavaScript functions in a JavaScript runtime. The published Node command is provided for independent reproduction; it has not been separately executed in Node or GitHub Actions. See [expected output](expected-output.json). No live model accuracy, token costs or real-world performance metrics are claimed.

## Extension for students

Replace the simulated reviewer rules with independently prompted agents using the same dated evidence packet. Require evidence IDs for every claim; compare the agents' output with a human-reviewed reference and record disagreement, hallucinations, latency and cost. Never let a model approve consequential action by itself.
