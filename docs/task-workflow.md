# Task readiness and completion

These shared checklists complement each task's specific acceptance criteria. The developer approved these rules in chat on 9 December 2026. This approval establishes the workflow; it does not approve any draft task, ADR, closure, push, or publication.

## Definition of Ready

Before Builder starts implementation:
- The task states its purpose, scope, and explicit exclusions.
- The developer has explicitly approved the current acceptance criteria.
- A short implementation plan and a verification approach for each criterion are recorded.
- Blocking questions and dependencies are resolved.
- Significant architectural decisions have a logged ADR approved by the developer before implementation.
- Permissions required for the implementation are available. Later push/publication approval may remain pending while local implementation proceeds.

Research and drafting may happen before readiness. Record the approval's source and scope on the task; never infer approval from elapsed time or a board move. A revised plan that changes scope or architecture must pass the corresponding approval gate again.

## Definition of Done

Before closure:
- Every acceptance criterion has recorded verification evidence; unverified criteria prevent closure.
- New or changed application behavior has an observed failing test before implementation and a passing test afterward. Relevant existing tests pass. Documentation-only tasks use an appropriate review rather than an artificial behavioral test.
- Changes follow the agreed scope and architecture.
- Applicable ADRs reflect the final implementation and have the required approval.
- Reviewer has checked the changes and evidence; blocking findings are resolved. Self-review is explicitly labelled.
- The task report records changed files or revision, actual checks and results, review findings, and remaining limitations.
- The developer explicitly approves closure after seeing the evidence and review.

Non-blocking limitations must be disclosed for the developer's closure decision. Neither Builder nor Reviewer can grant developer approval. Push and publication require separate explicit approval even after closure. A publication task closes only after the approved publication is verified.

## Backlog.md workflow

Backlog.md is the task and plan record. Reports hold detailed evidence; link the relevant report and ADRs from each task. Use its CLI for task changes so metadata stays consistent. Start with `backlog instructions overview`, then read the guide for the action you will perform. Command names vary by installed version; consult local help.

- Draft: proposed work. Discuss and obtain approval of task-specific criteria before promoting it to To Do. Existing drafts are unapproved.
- To Do: criteria approved; complete and check the remaining Ready items before starting implementation.
- In Progress: Builder has checked Ready and started the approved task. Record the current plan, verification approach, approvals, and progress on the task.
- Review: Builder hands off the exact changes and evidence. Reviewer checks them and returns blocking findings to Builder; move affected work back to In Progress.
- Awaiting Approval: engineering checks and review are complete; the task is waiting for the developer's closure decision.
- Done: the developer has approved closure and the decision is recorded. Do not mark Done merely because tests pass.

If scope or requirements change, pause affected work, update scope and criteria, and obtain developer approval before continuing. Unaffected work already approved may continue. Record blockers in task notes and label them blocked; do not treat an unresolved dependency as ready.

A column or checked box is a workflow record, not a security boundary. These rules currently depend on agent compliance and developer review; no automatic permission gate has been implemented.

## ADRs

Store significant architectural decisions in `docs/adrs/` using `TEMPLATE.md`. Log context, alternatives, decision, consequences, status, related task, and evidence of developer approval. Routine changes following the existing architecture do not need a new ADR. Proposed ADRs cannot authorize implementation. Keep superseded decisions as history and link their replacement.
