---
title: How to write an evaluation plan for an AI feature
description: Why accuracy misleads, how to choose a measure from the cost of errors, and a small Python script to check your numbers.
topic: AI Product Management
---

A normal feature has acceptance criteria: given this input, expect that output. An AI feature gives the right output *most* of the time, so "does it work?" has to become "how often, on what, and is that enough?"

An evaluation plan answers those questions before the team starts tuning. A product manager can write one without knowing how the model works inside.

## Start with the decision

Write one sentence that names the decision the numbers will support:

> We will turn on automatic flagging for all customers if it finds enough of the relevant documents without flooding reviewers.

"Enough" and "flooding" are the two things you now need to measure.

## Why accuracy misleads

Take a made-up test set of 1,000 documents where 100 are relevant. The model flags 150 documents, and 80 of those really are relevant.

| | Relevant | Not relevant |
|---|---|---|
| **Flagged** | 80 | 70 |
| **Not flagged** | 20 | 830 |

- **Accuracy** is (80 + 830) / 1,000 = **91%**.
- **Precision** is 80 / 150 = **53%**. About half of what reviewers open is relevant.
- **Recall** is 80 / 100 = **80%**. One relevant document in five is missed.

Now compare a "model" that flags nothing. It gets all 900 irrelevant documents right, so its accuracy is **90%**, and it is useless. When the thing you are looking for is rare, accuracy mostly measures how rare it is.

## Choose the measure from the cost of errors

- If a **miss** is expensive, such as a safety issue or a legal document, set a floor for recall and then get the best precision you can.
- If a **false alarm** is expensive, such as blocking a real customer's payment, set a floor for precision instead.
- If both matter, put a rough cost on each and compare versions by total cost.

Write the target as a pair: "recall of at least 90%, with precision no lower than 50%." A single number invites the team to improve it at the expense of the other one.

## Build the test set with care

1. **Use real cases**, with permission, from the customers and languages you will serve.
2. **Have two people label a sample separately.** If they often disagree, fix the definition before you blame the model.
3. **Keep the test set apart.** Anything used for tuning or as an example in a prompt can't also be used for the final test.
4. **Tag the slices you care about**, such as short documents, scanned files or a particular language. A good average can hide a slice that fails badly.

## Say how sure you are

The 80% recall above rests on only 100 relevant documents. A 95% confidence interval runs from about 71% to 87%. If the next version scores 83% on the same number of examples, that may be noise.

This script needs only standard Python:

```python
from math import sqrt

def interval(hits, total, z=1.96):
    """95% Wilson score interval for a proportion."""
    p = hits / total
    d = 1 + z**2 / total
    mid = (p + z**2 / (2 * total)) / d
    half = z * sqrt(p * (1 - p) / total + z**2 / (4 * total**2)) / d
    return mid - half, mid + half

tp, fp, fn = 80, 70, 20
for name, hits, total in [("precision", tp, tp + fp), ("recall", tp, tp + fn)]:
    low, high = interval(hits, total)
    print(f"{name}: {hits / total:.0%} (95% interval {low:.0%} to {high:.0%})")
```

It prints:

```text
precision: 53% (95% interval 45% to 61%)
recall: 80% (95% interval 71% to 87%)
```

If the interval is too wide to make your decision, you need more labelled examples of the rare class. More examples of the common class won't narrow it.

## What changes for generated text

Summaries and chat answers have no single right output, so replace "correct" with a short checklist that a reviewer can answer yes or no:

- Is every claim supported by the source?
- Is anything important missing?
- Would you send this without editing it?

Yes/no questions are easier to agree on than scores out of ten. If you use another model as the judge, first check it against human answers on a sample, and repeat the check when either model changes.

## After launch

The test set describes the past. Once real users arrive, track a behaviour that signals an error, such as edits, overrides or undo clicks, and add the interesting failures to the next test set. Rerun the full test before every change to the model, the prompt or the data it reads.

## The plan on one page

```text
Decision:        what the result will let us do
Error costs:     a miss costs... / a false alarm costs...
Target:          recall >= ... with precision >= ...
Test set:        source, size, number of rare cases
Labelling:       who, how disagreements are settled
Slices:          groups that must each pass
Live signal:     the user behaviour that shows errors
Rerun when:      model, prompt or data changes
```
