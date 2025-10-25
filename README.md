# React-Work — React Fundamentals Practice

This repository contains a collection of small, focused React exercises used to learn and revisit core concepts such as components, props, state, events, lists, conditional rendering, and essential hooks. Each folder is a self‑contained mini‑app or demo, so you can open any topic, run it independently, and iterate quickly without affecting other examples.

## Folder index (by topic)

- 1Basic — minimal setup and first JSX/component examples.
- 2CardComponents — simple presentational components and composition patterns.
- 3StylingComponents — styling approaches for components (inline/CSS modules/etc.).
- 4Props — unidirectional data flow with props and prop-driven rendering.
- 5ConditionalRendering — rendering branches based on state/props.
- 6RenderingLists — mapping arrays with keys and list item components.
- 7ClickEvents — event handlers and passing callbacks to children.
- 8UseState — local component state and updater patterns.
- 9OnChange — controlled inputs and form state.
- 10ColourPickerApp — small app combining state + events + controlled inputs.
- 11UpdaterFunction — functional setState patterns to avoid stale closures.
- 12UpdateObjectAndArrayState — immutable updates for objects/arrays.
- 13UpdateArrayOfObjectsState — updating collections immutably (add/edit/remove).
- 14TodoListApp — CRUD pattern with lists, keys, and derived UI state.
- 15UseEffect — side effects (timers, subscriptions, fetching) and cleanup.
- 16DigitalClockApp — effect timing and scheduling example.
- 17UseContext — prop‑drilling alternatives and shared state via context.
- 18UseRef — refs for DOM access, mutable boxes, and instance variables.
- 19Stopwatch — state + effect coordination (intervals, start/stop/reset).

## How to run an exercise

1. Open a topic folder (for example, `14TodoListApp`) in your editor.
2. If the folder has a `package.json`, install and run its scripts:
   - `npm install` then `npm run dev` or `npm start` (varies by tooling).
3. If there is no tooling, the folder may contain plain React snippets intended for quick reference rather than a bootstrapped app; read comments inside the files before running or copy code into your preferred React starter template.

## Learning goals

- Practice component structure, props, local state, events, lists with keys, and conditional rendering in isolation to build intuition before combining concepts.
- Explore core hooks (`useState`, `useEffect`, `useContext`, `useRef`) in targeted examples to understand when and why to use each.
- Keep each example small and focused; avoid deep nesting and over‑engineering while learning fundamentals.

## Notes

- Each folder is intentionally self‑contained; feel free to duplicate a folder to experiment without breaking the original example.  
