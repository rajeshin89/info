---
title: Low-code in enterprise products, where it helps and where it hurts
description: A practical way to decide which parts of a SaaS product to make configurable, and the hidden costs to plan for.
topic: SaaS & Platform
---

Enterprise customers all want the same product, except for the parts they want changed. Low-code tools promise a way out: give customers forms, rules and workflows they can configure, and stop writing custom code for each contract.

That works for some layers of a product and causes trouble in others. The skill is in choosing the line.

## Sort requests by how they vary

Take your last twenty customisation requests and put each into one of three groups:

| What varies | Example | Good fit for low-code? |
|---|---|---|
| **Values** | Labels, thresholds, reminder days | Yes, as plain settings |
| **Sequence** | Who approves, in what order, with what notices | Yes, as a workflow builder |
| **Meaning** | What counts as a "closed" case | Rarely; it affects reports, permissions and integrations |

Values and sequence can differ between customers without the product losing its shape. Meaning can't. Once "closed" means four things, every report and every integration has to handle all four.

## Where low-code helps

- **Forms and intake.** Fields change often, and customers know their own fields best.
- **Approval flows.** The steps differ between companies but the building blocks repeat.
- **Notifications and templates.** They change often and are easy to undo.
- **Internal tools and early versions.** You learn what customers need before you invest in engineering.

These share a pattern: changes are frequent, mistakes are visible and undoing them is easy.

## Where it hurts

- **Heavy data processing.** Visual logic that runs well on 100 records may not on a million, and it is harder to tune.
- **Security and permissions.** Access rules need review and tests, and should not be editable by accident.
- **Complex branching.** A flow with forty boxes is a program without the tools programmers rely on, such as code review and automated tests.
- **Core calculations.** If a number appears in an audit or an invoice, keep it in tested code.

A useful warning sign: when people ask for loops, variables and error handling in the visual builder, they need code. Give them an API or an extension point instead.

## The costs that arrive later

Low-code makes the first version cheaper. Plan for what follows:

1. **Upgrades.** Each customer's configuration is something you must not break. Keep a set of real configurations, with permission, and run them before every release.
2. **Support.** "It doesn't work" now might mean your bug or their setup. Support staff need a way to see a customer's configuration and what changed recently.
3. **Moving changes safely.** Customers need to try a change in a test environment, move it to production and roll it back.
4. **Ownership.** The person who built the workflow will leave. Require a name and a description on every flow.

If you can't fund these four, offer fewer options. A small set of settings that always works beats a builder that customers are afraid to touch.

## Set limits early

Limits are easier to raise than to introduce. Decide on day one:

```yaml
workflow_limits:
  max_steps: 25
  max_branches_per_step: 5
  nested_workflows: false
  requires_owner: true
  requires_description: true
  audit_log: always_on
  environments: [test, production]
```

The numbers are examples; the point is to have some. Explain them in the product at the moment someone reaches one, and suggest what to do instead.

## A short decision checklist

Before making something configurable, ask:

- [ ] Have at least three customers asked for *different* versions of it?
- [ ] Can a mistake be seen quickly and undone by the customer?
- [ ] Will reports and integrations still mean the same thing?
- [ ] Can support see what was changed, when and by whom?
- [ ] Do we have a test that uses real customer configurations?

Five ticks: build it. Three or four: ship it as a fixed setting first and watch how it is used. Fewer than that: the product should have an opinion here, and your job is to choose a good one.
