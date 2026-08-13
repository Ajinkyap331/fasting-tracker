# PROTOTYPE — Home and History screens

Throwaway UI prototype for [issue #2](https://github.com/Ajinkyap331/fasting-tracker/issues/2).
Not production code. Nothing here is meant to be promoted as-is.

Three structurally different variants of the Home + History screens, switchable via
`?variant=A|B|C` and the floating bar at the bottom of the screen.

Run it:

```bash
cd prototypes/home-history
npm install
npm run dev
```

Then open http://localhost:5173/?variant=A and use the bottom bar (or the ← / → arrow keys)
to cycle variants.

## What each variant is arguing

| | A — Dial | B — Single feed | C — Ledger |
|---|---|---|---|
| Screens | Home and History are separate tabs | one scrolling page: active fast on top, history below | Home and History separate, dense |
| Live counter | `16h 24m 09s`, ticks every second | `16h 24m`, ticks every minute | `16:24`, ticks every minute |
| Idle state | dimmed ring reading `0h 00m` | "Start your first fast" card | empty ledger + two start buttons |
| Custom past start | FAB expands to "Start now" / "Start earlier" | segment `Now` / `Earlier…` on the start card | two side-by-side buttons |
| Delete | swipe (`ion-item-sliding`) | overflow `⋯` → action sheet | long-press → multi-select + toolbar trash |
| Edit | swipe → Edit | action sheet → Edit | tap row |

State is in memory only — reload resets it. The **Reseed** button on the floating bar restores
the sample data (an active fast plus seven completed ones) so an idle state can be re-tested.

The edit sheet is deliberately shared across all three variants: how editing works is still
`Not yet specified` on the map, and this ticket is only about Home and History.
