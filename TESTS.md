# Reproduce the verification test

## Offline review

Run `node check.cjs` from the repository root. No packages or network access are needed. The script reads the actual filter expressions and a synthetic CSV row. It models the operators used here, not the full Make runtime.

## Live observations

| Test | Result |
| --- | --- |
| Invitation | A separate Classroom API request in Make created a student invitation. |
| Acceptance | The student view showed the class under Enrolled after Join. |
| Drive | The owner and one reader were present in the test folder. |
| Missing email | An earlier validation test wrote a hold message to column L. |
| Verification | On 24 December 2026 the row already showed ENROLLED from manual confirmation. Make wrote ENROLLED and populated M at 10:15:31 UTC. |
| Repeat | One row remained. The timestamp and invitation ID were unchanged. |

## Run in an isolated test account

1. Import Enrolments.csv into a tab named Enrolments. Preserve columns A through M. Store identifiers as plain text. Replace synthetic values with approved test data. Keep one ENR-001 row.
2. Use a student who has joined the test course. Confirm Viewer access independently before marking J as ACCESS_GRANTED. Leave M empty.
3. Replace REPLACE_WITH_TEST_SHEET_ID throughout a local copy of the JSON. Import it into an empty Make scenario with scheduling off. Reconnect every Sheets module and select the teacher's Classroom OAuth connection for HTTP. Enable the Classroom API and grant roster read access. Refresh field mappings after reconnecting.
4. Check the GET URL, course ID in E and student email in C. Run once. Confirm H is ENROLLED and M has a UTC timestamp. Repeat without edits. Confirm that M stays unchanged and the roster lookup is skipped in the execution inspector.

The public template has connection bindings and private metadata removed. The connected original was tested live. The sanitized copy was checked offline only.

## Troubleshooting

- No route runs when the ID is absent or ambiguous. Check A, email format, H (INVITED or ENROLLED), J and M.
- A missing email writes a hold message only when L is empty. Review old errors manually.
- On HTTP failure, inspect the account, course, API permissions and whether the invitation was accepted. An HTTP error stops the request path. Never infer acceptance from an invitation.
- H and M are separate writes. If M fails, reconcile the row before retrying. The verification timestamp is a snapshot, not continuous membership monitoring. Keep test rows stable during execution.
