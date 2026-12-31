---
title: Five questions to ask before you add AI to a product
description: A short test for deciding whether a feature needs a model, a rule or a better form, with a worked example.
topic: AI Product Management
---

"Can we add AI to this?" is a request for a solution. The product manager's first job is to find the problem it is meant to solve, then check whether a model is the cheapest reliable way to solve it.

These five questions usually settle that in one meeting. Take them in order, because an early "no" saves you the rest.

## 1. What does the user do today, step by step?

Write down the current task as a list of actions, with the time each one takes. If nobody in the room can do this, stop and go and watch a user.

Say a support lead spends 40 minutes each morning sorting new tickets into queues. The steps might be: open the ticket, read it, look up the customer's plan, choose a queue, assign it. Reading and choosing are candidates for a model. Looking up the plan is a database query, and no model will do it better.

Most "AI features" shrink at this step. One or two actions need judgement, and the rest need ordinary software.

## 2. Would a rule do the job?

Try to write the logic as `if` statements. If ten rules cover most cases, ship the rules. They are quick to run, simple to test and easy to explain to a customer.

A model earns its place when the input varies in ways you can't list in advance: free text, images, speech, or patterns spread across many weak signals.

| Situation | Better first choice |
|---|---|
| The answer depends on a few known fields | Rules |
| The user knows the answer but the form is slow | Better form, defaults or templates |
| The input is free text and wording varies widely | Model |
| The answer must be exact, such as tax or billing | Rules, with a model only to read the input |
| Nobody can agree on the right answer | Neither, until the team defines it |

The last row matters most. If two experts disagree on how a ticket should be sorted, a model will learn the disagreement.

## 3. What happens when it is wrong?

Every model makes mistakes, so design for the mistake before you design for the success. For each kind of error, write down three things:

- **Who notices?** The user, someone downstream, or nobody.
- **What does it cost?** Seconds, money, or trust.
- **How is it undone?** One click, a support call, or not at all.

A ticket sent to the wrong queue is noticed by an agent and fixed in one click. A refund approved in error may not be noticed for weeks. The first can run automatically. The second should be a suggestion that a person confirms.

This gives you a simple rule for autonomy: **let the system act alone only where errors are visible and cheap to reverse.**

## 4. Where will the examples come from?

You need real examples to test the feature even if you never train a model yourself. Ask:

1. Do we have a few hundred past cases with the correct outcome recorded?
2. Are we allowed to use them for this purpose, under our contracts and privacy commitments?
3. Do they include the awkward cases, or only the tidy ones?

If the answer to the first question is no, your first release is a tool that helps people do the task while recording what they decide. That is a useful product, and it produces the data you were missing.

## 5. What would make us switch it off?

Agree on this before launch, while nobody is attached to the result. Name a measure, a threshold and an owner:

> If agents move more than 15% of auto-sorted tickets to another queue in any week, sorting goes back to suggestions only. The support product manager makes the call.

The 15% here is only an example. Yours should come from question 3: how many errors can people absorb before the feature costs more time than it saves?

## A one-page template

Copy this into your next proposal.

```text
Task today:        steps and time per step
Step to improve:   the one that needs judgement
Why not rules:     what varies that we can't list
If it is wrong:    who notices, cost, how to undo
Autonomy:          acts alone / suggests / drafts
Test examples:     source, number, permission to use
Switch-off rule:   measure, threshold, owner
```

If you can fill in every line, you have a feature worth building. If one is blank, that line is your next piece of work, and it is much cheaper to do now than after launch.
