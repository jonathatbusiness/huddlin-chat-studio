# Agent Instructions

## Token and Resource Efficiency

- Minimize token consumption throughout every task.
- Inspect only files directly relevant to the current request.
- Use targeted searches instead of reading entire directories or large files.
- Read only the relevant sections of large files.
- Do not repeatedly inspect files that have already been analyzed unless they have changed.
- Exclude node_modules, dist, coverage, test-results, build artifacts, and unrelated reference files from searches.
- Do not perform exhaustive repository analysis for localized changes.
- Reuse existing context, established decisions, and previous implementation patterns.
- Avoid unnecessary tool calls, redundant commands, and repeated verification.
- Keep terminal output focused on relevant results.
- Do not delegate routine tasks to additional agents unless explicitly requested.

## Scope Control

- Implement only what the user explicitly requests.
- Do not introduce unsolicited features, improvements, or architectural changes.
- Do not refactor unrelated code.
- Do not modify unrelated files.
- Do not rewrite working implementations without a demonstrated need.
- Prefer small, targeted patches over complete file replacements.
- Do not install, remove, or upgrade dependencies unnecessarily.
- Do not create additional documentation unless requested.
- Do not create temporary scripts or files unless technically necessary.
- Preserve existing functionality and established design decisions.

## Code Organization

- Use React, TypeScript, and Vite.
- Maintain the existing feature-based directory structure.
- Keep components focused on a single responsibility.
- Separate presentation, business logic, state management, and utility functions.
- Reuse existing components, hooks, types, constants, and utilities.
- Avoid duplicated logic and unnecessary abstractions.
- Use descriptive English identifiers.
- Keep source code and technical comments in English.
- Add comments only when the implementation is not self-explanatory.
- Maintain strict TypeScript compatibility.
- Do not suppress errors to bypass validation.

## Styling

- Use CSS Modules for component-specific styling.
- Maintain centralized design tokens through CSS custom properties.
- Reuse existing colors, typography, spacing, and layout patterns.
- Avoid duplicated CSS declarations.
- Avoid inline styles except for calculated or dynamic values.
- Keep editor styling separate from exported artwork styling.
- Preserve the established SyncSpace visual identity.
- Do not redesign existing interfaces unless requested.

## Drag and Drop

- Preserve the installed dnd-kit package family and API.
- Do not mix incompatible dnd-kit implementations.
- Do not replace working drag-and-drop logic unnecessarily.
- Use stable identifiers rather than array indexes.
- Maintain a single chronological message array.
- Treat message direction as an individual message property.
- Apply reorder and direction changes atomically.
- Preserve message content during drag operations.
- Prevent duplicate, missing, or corrupted messages.
- Keep drag handles independent from editable form controls.

## Artwork Rendering

- Maintain an exact 1080 x 1080 output resolution.
- Use a shared rendering pipeline for preview and PNG export.
- Preserve the established artwork geometry and visual identity.
- Calculate conversation capacity from actual content dimensions.
- Respect minimum typography and spacing thresholds.
- Never silently truncate user content.
- Prevent overlapping or clipped elements.
- Preserve consistent participant avatars and metadata.
- Keep exported artwork independent of viewport size and browser zoom.

## Testing and Verification

- Run only tests and validation commands explicitly requested by the user.
- Do not automatically execute full test suites.
- Do not automatically run builds, linting, type checking, or end-to-end tests.
- Do not create new tests unless requested.
- Do not repeat successful tests without a relevant subsequent change.
- When targeted testing is requested, test only the affected functionality.
- When browser testing is requested, use the shortest interaction sequence necessary.
- Avoid exhaustive edge-case testing unless explicitly requested.
- If a critical issue requires additional verification, explain why before expanding the testing scope.
- Never claim that unexecuted tests passed.
- Clearly distinguish implementation from actual verification.

## Git and File Operations

- Do not commit, push, merge, or create branches unless requested.
- Do not discard or overwrite existing user changes.
- Do not modify unrelated configuration files.
- Do not regenerate lockfiles unless dependency changes require it.
- Preserve existing file naming and formatting conventions.
- Avoid formatting entire files when making localized changes.

## Communication

- Be concise and technically precise.
- Avoid lengthy explanations of routine operations.
- Do not repeat the user's requirements back to them.
- Do not provide unnecessary implementation plans for straightforward tasks.
- Avoid excessive progress updates.
- Report blockers immediately and clearly.
- Ask questions only when a missing decision genuinely prevents implementation.
- Do not request confirmation for routine operations within the authorized scope.
- After completing a task, briefly report changes, requested validation results, and unresolved issues.
- Do not include full source code or large diffs in the response unless requested.

## Task Completion

- Stop when the requested scope has been completed.
- Do not expand the task into additional development phases.
- Do not perform unsolicited cleanup or optimization.
- Do not suggest unrelated follow-up work.
- Prioritize correctness, maintainability, and minimal resource consumption.
