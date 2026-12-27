# Changelog

## Unreleased

### Added

- Preview Today and overdue in three sizes using fictional tasks, deadlines and priorities. No Todoist connection is needed for the preview.

### Upgrade

- Requires Aides 0.8.6 or later on both ends. The new connector path keeps the existing project permissions.

## 1.0.0

### Added

- Browse one authorized Todoist project by date, task, section and label. Check overdue work in the optional widget.
- Review task creation, edits, moves, completion, reopening and comments with separate verification. Check the next occurrence for recurring work.
- Rank deadlines with explicit local model access in English or Simplified Chinese.

### Security

- Require a reviewed public OAuth connection and selected project IDs. Task creation needs both read access and task addition. Deletion is unavailable.

### Upgrade

- Requires ecosystem services v2. Service access is pending approval. Check account and project grants before enabling changes.
