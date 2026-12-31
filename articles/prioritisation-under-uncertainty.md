---
title: Your priority score is a guess, so test how fragile it is
description: How to use RICE without being fooled by it, including a two-minute check that shows when a ranking can't be trusted.
topic: Product Management
---

Scoring frameworks are popular because they turn an argument into a spreadsheet. The risk is that the spreadsheet looks more certain than the guesses inside it.

RICE is a good example. It multiplies **reach**, **impact** and **confidence**, then divides by **effort**. The arithmetic is exact. The inputs rarely are.

## A ranking that flips

Two made-up features:

| Feature | Reach per quarter | Impact | Confidence | Effort (person-months) | Score |
|---|---|---|---|---|---|
| A: bulk export | 400 | 2 | 80% | 4 | **160** |
| B: onboarding tips | 2,000 | 0.5 | 50% | 2 | **250** |

B wins clearly. Now suppose someone asks how you got 50% confidence for B, and the honest answer is 30%. B's score becomes 2,000 × 0.5 × 0.3 / 2 = **150**, and A is now ahead.

Nothing about the features changed. One guess moved, and so did the roadmap.

## The two-minute check

For each of your top items:

1. Pick the input you are least sure about.
2. Replace it with a low but believable value, then a high one.
3. See whether the item changes place.

If the order holds, stop debating and start work. If it flips, **the score has done its job**: it has shown you which unknown is worth investigating.

In the example, more discussion about A and B is wasted time. The useful next step is a small test of onboarding tips, perhaps a prototype with a handful of new users, because that one answer decides the order.

## Compare like with like

Scores mislead most when they mix different kinds of work. A security fix, a feature that wins a contract and a tidy-up of old code don't share a unit of "impact."

Split the capacity first, then rank inside each group:

- **Commitments:** contracts, compliance, security. Rank by deadline and consequence.
- **Growth:** new value for users or the business. Score these.
- **Health:** reliability, technical debt, support load. Rank by how much time they cost each month.

How much goes to each group is a leadership decision. Make it openly, once a quarter, instead of letting it happen by accident in the scoring.

## Saying no so that it sticks

A stakeholder who hears "it scored low" will argue with the score. Give three things instead:

> We're not doing bulk export this quarter. Onboarding is ahead because most new accounts never reach the reports that export depends on. If three more customers ask for export with a renewal at stake, we'll look at it again.

This names the **decision**, the **reason** in terms of users, and **what would change your mind**. The last part matters most. It turns a refusal into a condition, and it tells the stakeholder what evidence to bring.

Then write it down where everyone can see it. A visible list of "not now, because…" prevents the same debate next month.

## A decision log you can keep in a repository

```markdown
## 2026-Q1: Onboarding tips before bulk export

- **Decision:** build onboarding tips; revisit export in Q2
- **Why:** new accounts stall before they reach reports
- **Weakest assumption:** tips change behaviour (confidence 30–50%)
- **Test:** prototype with new users before the build starts
- **Would change our mind:** three renewals that depend on export
- **Owner:** product manager, onboarding
```

Review these entries at the end of the quarter. You will learn which guesses you tend to get wrong, and that improves your next set of scores more than any new framework.
