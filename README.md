# Google Classroom enrolment with Make

**Can we tell when an invited student actually joins?** This prototype checks the class roster and records confirmed membership in Google Sheets. A second run skips the verified row.

[Make blueprint](verification.blueprint.json) · [Test notes and setup](TESTS.md) · [Sample sheet](Enrolments.csv) · [Portfolio](https://mahdi-eqbal.github.io/revenue-systems-gtm-engineering-portfolio/)

## What ran

In a two-account test, Make sent a Classroom invitation by email. The student clicked **Join**. The saved verification scenario then queried Classroom and wrote the result to Sheets.

| Verification run | Rows | Classroom status | Verification time (UTC) |
| --- | ---: | --- | --- |
| First | 1 | ENROLLED | 10:15:31 |
| Repeat | 1 | ENROLLED | 10:15:31 |

The original invitation ID stayed the same. These are recorded observations from the demo. The [offline checks](check.cjs) let reviewers inspect the filter logic independently.

## Verification scenario

```mermaid
flowchart TD
  A[Find ENR-001 in Sheets] --> B{Exactly one match?}
  B -->|Yes| C{Email present?}
  B -->|No| D[Skip]
  C -->|No| E[Log missing email once]
  C -->|Yes| F{Eligible and unverified?}
  F -->|No| D
  F -->|Yes| G[GET Classroom student]
  G --> H{User ID and matching course?}
  H -->|Yes| I[Write ENROLLED then UTC timestamp]
  H -->|No| D
```

The published template covers the roster lookup and Sheet updates. The original invitation was a separate Make request. Drive Viewer access was granted separately and the scenario checks the recorded access flag. It never sends invitations or changes permissions.

**Scope:** One demo record. The replay guard protects verification only. Payments, instalments, Gmail and reminders are outside this prototype. No student records, credentials or live resource IDs are included.
