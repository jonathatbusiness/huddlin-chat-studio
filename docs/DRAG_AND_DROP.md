# Drag and drop

The installed packages are `@dnd-kit/react` and `@dnd-kit/helpers` 0.5.1. The editor uses one `DragDropProvider` and `useSortable` for each message, with `handleRef` attached exclusively to the grip button. `useDroppable` supplies empty direction targets and end insertion targets. The source and target IDs come from `event.operation`; `event.canceled` leaves the draft untouched.

Each row has one message. The opposing cell is a direction target named `zone:<index>:<direction>`. Message IDs are UUIDs. A drop resolves to `{messageId, targetIndex, targetDirection}`. When dropping into an insertion zone after the source, the destination index is reduced by one to account for removal. The reducer removes once and inserts once in one state update. Dropping on another message uses that message's index and direction. Manual controls invoke the same reducer action.
