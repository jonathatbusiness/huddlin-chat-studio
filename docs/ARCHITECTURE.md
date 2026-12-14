# Architecture

The application uses a single versioned `StudioDraft` in React Context and a pure reducer. `messages` is the only chronological collection; direction is a message property. Project editing, conversation editing, artwork layout, SVG presentation, and PNG serialization live in separate feature modules. Preview and export use the same SVG. Canvas measurement drives the three bounded layout profiles and capacity gate. LocalStorage stores only the draft, and invalid saved data falls back to a blank draft.

The supplied resume implementation uses `@dnd-kit/react` 0.5.1 `DragDropProvider`, `DragOverlay`, and `useSortable` with a dedicated `handleRef`. SyncSpace keeps that package family and adds explicit row and direction targets; a resolved drop applies order and direction in one reducer action. The artwork reference image is absent from `references/`, so the written geometry and palette are the visual source.
