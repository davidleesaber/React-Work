# React-Work — React Fundamentals Practice

This repository contains a collection of small, focused React exercises used to learn and revisit core concepts such as components, props, state, events, lists, conditional rendering, and essential hooks [web:165][web:168]. Each folder is a self‑contained mini‑app or demo, so you can open any topic, run it independently, and iterate quickly without affecting other examples [web:165][web:168].

## Folder index (by topic)

- 1Basic — minimal setup and first JSX/component examples [web:165].  
- 2CardComponents — simple presentational components and composition patterns [web:165].  
- 3StylingComponents — styling approaches for components (inline/CSS modules/etc.) [web:165].  
- 4Props — unidirectional data flow with props and prop-driven rendering [web:165].  
- 5ConditionalRendering — rendering branches based on state/props [web:165].  
- 6RenderingLists — mapping arrays with keys and list item components [web:165].  
- 7ClickEvents — event handlers and passing callbacks to children [web:165].  
- 8UseState — local component state and updater patterns [web:165].  
- 9OnChange — controlled inputs and form state [web:165].  
- 10ColourPickerApp — small app combining state + events + controlled inputs [web:165].  
- 11UpdaterFunction — functional setState patterns to avoid stale closures [web:165].  
- 12UpdateObjectAndArrayState — immutable updates for objects/arrays [web:165].  
- 13UpdateArrayOfObjectsState — updating collections immutably (add/edit/remove) [web:165].  
- 14TodoListApp — CRUD pattern with lists, keys, and derived UI state [web:165].  
- 15UseEffect — side effects (timers, subscriptions, fetching) and cleanup [web:165].  
- 16DigitalClockApp — effect timing and scheduling example [web:165].  
- 17UseContext — prop‑drilling alternatives and shared state via context [web:165].  
- 18UseRef — refs for DOM access, mutable boxes, and instance variables [web:165].  
- 19Stopwatch — state + effect coordination (intervals, start/stop/reset) [web:165].

## How to run an exercise

1. Open a topic folder (for example, `14TodoListApp`) in your editor [web:146].  
2. If the folder has a `package.json`, install and run its scripts:  
   - `npm install` then `npm run dev` or `npm start` (varies by tooling) [web:168].  
3. If there is no tooling, the folder may contain plain React snippets intended for quick reference rather than a bootstrapped app; read comments inside the files before running or copy code into your preferred React starter template [web:165][web:168].

## Learning goals

- Practice component structure, props, local state, events, lists with keys, and conditional rendering in isolation to build intuition before combining concepts [web:165].  
- Explore core hooks (`useState`, `useEffect`, `useContext`, `useRef`) in targeted examples to understand when and why to use each [web:165][web:168].  
- Keep each example small and focused; avoid deep nesting and over‑engineering while learning fundamentals [web:165][web:163].

## Notes

- Each folder is intentionally self‑contained; feel free to duplicate a folder to experiment without breaking the original example [web:165].  
