# Todoist for Aides

## Overview

Plan work in a selected Todoist project. See overdue tasks, review upcoming deadlines and approve one change at a time. Todoist sign-in remains unavailable pending approval of a public client and service profile.

## Features

- **Todoist projects** shows active tasks by project, today or future due date. Search titles, filter by one exact label or section ID, and open details to inspect parents, notes, comments, labels and recurrence. Use the task ID lookup for a known completed item. Clear the ID to return to the active list.
- **New task** accepts a section ID or parent task ID. A selected task offers edits, moves to another authorized project, completion, reopening and comments. Review the destination and the values before approving. A move can expose descendants, comments and attachments to other people. Completing a regular task closes subtasks. Reopening can restore ancestors. Completing a recurring task advances its due date.
- **Today and overdue** is an optional read-only widget for up to six tasks in one project. It shows the query time and opens the project view. Dates follow the Todoist account time zone. Fixed times retain their offset or zone. The app does not schedule a background scan. In **Edit widgets**, compare the small, medium (default) and large sizes with fictional tasks and deadlines. Previewing works offline and never queries Todoist.
- **Plan Todoist work** helps a permitted local model rank tasks and propose additions or edits. Aides Tasks remains separate. The component creates no mirror or index.

Each query checks up to 16 pages of 100 items. The view shows up to 40 tasks, Chat up to 12 and the comment reader up to 50 comments. A partial result can mean more matches or the scan limit. Enter the next page number and reload with the same filters. Changing tasks remotely can change page order. English and Simplified Chinese are included.

## Getting started

1. When a reviewed connection is available, add Todoist to the intended Area. Open **Settings → Accounts** and authorize the desired account in the browser. Start with read access. If the host reports an unavailable registration, stop there. Never paste a token in Chat or a form.
2. Bind the connection to the exact Todoist project IDs from the project links. Check the account and IDs even when names match. Select a project in the page settings and enable task and section reads. Grant further operations only as needed. For a move, bind both projects to the same connection and Area.
3. Open **Todoist projects** and check the displayed project ID and time zone. Select Today or Upcoming, then reload. Optional filters include the section IDs listed under More filters. Add the widget separately with task reads for the chosen project.

## Examples

- Ask “Rank three tasks due before Friday in my Thesis project.” Confirm the date, project and ranking criteria. Review each proposed priority before requesting any edits. P1 is most urgent. Priority changes leave the board's manual ordering alone.
- Create “Review citations” with **Exact time** and enter `2026-12-30T08:30:00+08:00`. For weekly work choose **Recurring**, set the language to English and enter “every Friday”. Check the returned due date after completing one occurrence.
- To move a task, select it, enter the destination project ID and optionally a section ID in that project. Confirm that both projects allow changes. Check the destination and due time after the move. In edits blank fields stay unchanged. A comma-separated label list replaces all labels and a single dash clears them. A new schedule replaces the old recurrence.

## Requirements

Aides 0.8.6 or later with ecosystem services v2 and native presentation 4, a working network and a Todoist account are required. Both workspace clients need compatible capabilities. Todoist plan, team access and rate limits apply. Aides does not buy a subscription. A [public OAuth client and approved callback](https://developer.todoist.com/api/v1/) and signed Aides service profile are required. An isolated package test does not enable sign-in.

## Permissions

- Account and project reads use `data:read`. Creation requires `task:add` alongside reading because identity and the resulting task must be verified. Add-only grants cannot be used here. Editing, moving, closing, reopening and commenting require `data:read_write` with the read grant. The host checks the returned scope set. A mismatch requires a new authorization. No deletion scope is requested.
- Changes send the approved fields to Todoist. Collaborators may see them and receive notifications. The host rechecks identity, role, source revision and target, sends one change and reads it back. Todoist provides no atomic version condition here. On conflict keep the draft and refresh. For a missing or uncertain receipt compare Todoist and Aides Activity before any new submission.
- Enable local model access explicitly for each request. The widget and comments stay display-only. Cloud model use, indexing, persistent sync, vectorization and automation are disabled. When offline, reconnect before relying on the list. On rate limiting wait for the displayed retry interval.
- Disable the Area binding and disconnect in Accounts to stop local access. Remove the connected app in Todoist settings to revoke upstream access. Check disabled operations and selected IDs after updates or rollback. Removing the component leaves remote tasks intact.

## Development

Use Node.js 24.12 or later. The unreleased source requires tools that support the plural `connectors/` directory and `widgetPresentation` v1. The current workflow pin predates these changes. Use a compatible local tools checkout until the reviewed update is available. Set AIDES_COMPONENT_CLI to the absolute path of cli/index.mts in the selected checkout. For the previous source format use the [pinned tools checkout](https://github.com/Aides-Project/components/tree/62a415fbe88026cf3556d43ffaf778fe7aac7020). Use the CLI and SDK from that same revision. The unsigned action list in test/fixtures is only for native profile review. Never add app registrations or credentials to this package.

~~~sh
for step in inspect validate locales test
do
  node "$AIDES_COMPONENT_CLI" "$step" component || exit 1
done
node "$AIDES_COMPONENT_CLI" test component test/fixtures/contracts.json
node --test test/*.test.mjs
node "$AIDES_COMPONENT_CLI" publication check
node "$AIDES_COMPONENT_CLI" publication check --version 1.0.0
node "$AIDES_COMPONENT_CLI" package component dist
node "$AIDES_COMPONENT_CLI" verify dist/todoist-1.0.0.zip dist/todoist-1.0.0.zip.sha256
~~~

Use AIDES_DESKTOP with an isolated debug executable. Preview views/agenda.json and widgets/today.json in normal, empty, error and denied states in en and zh-Hans. Use test/fixtures/preview.json for normal. Set AIDES_TEST_TODOIST_ARCHIVE to the verified ZIP when running the host's EcoN06 tests and OAuthTableTests. Verify archive install, replacement, rollback, disconnect and removal in a disposable workspace. Keep the current version when replacement checks fail.

## Contributing

Read [the contribution guide](CONTRIBUTING.md) and [development checks](AGENTS.md). Include synthetic fixtures and bilingual updates. Publication requires separate authorization.

## License

[MIT](LICENSE). Todoist is a third-party service subject to its own terms.
