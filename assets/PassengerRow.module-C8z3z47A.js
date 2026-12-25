const n=`/*
 * PassengerRow (Figma passenger_row 966:43839 / document_card 964:43287). Fluid width.
 * Data row: padding 12 8 12 12, gap 12; round tile 40 (Icons / Services Shape=Circle, 23 дек 2026; square 36 / 32 before), text at 64; no birth line since 23 дек 2026; text column gap 4, padding-right 12; trailing 32 high, padding 8.
 * Empty / error: the DS Cell inside the same card, its content padded 12 on the left like the data row.
 */
.card {
  --_radius: 20px; /* no token: Figma 20 (radius/lg = 16, radius/xl = 24), decision pending */
  --_tile: 40px; /* Figma 40 — the round «Icons / Services» tile (Shape=Circle) in document_card and the empty Cell, no token */
  --_tile-grey: linear-gradient(159deg, #c8c9ce 15%, #9094a6 117%); /* no token: Figma 966:43669 raw gradient of the empty tile */
  --_frame: 1.5px; /* Figma 1.5 — the Выбран stroke, no token */
  --_press-in: calc(var(--passenger-row-motion-press-in-duration) * var(--motion-scale));
  --_press-out: calc(var(--passenger-row-motion-press-out-duration) * var(--motion-scale));
  --_state: calc(var(--passenger-row-motion-state-duration) * var(--motion-scale));

  position: relative;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  border-radius: var(--_radius);
  background: var(--control-bg-surface);
  box-shadow: inset 0 0 0 var(--_frame) transparent;
  color: var(--control-text-default);
  text-align: left;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  transition:
    box-shadow var(--_state) var(--passenger-row-motion-state-easing),
    transform var(--_press-out) var(--passenger-row-motion-press-easing),
    opacity var(--_press-out) var(--passenger-row-motion-press-easing);
}
.card[data-selected] {
  /* the stroke is INSIDE the frame; drawn as an inset shadow. Figma makes Выбран 3 px taller (67 / 82 vs 64 / 79): the body gets 1.5 px more top and bottom */
  box-shadow: inset 0 0 0 var(--_frame) var(--control-border-accent);
}
.card[data-selected] .body {
  padding-top: calc(var(--spacing-md) + var(--_frame));
  padding-bottom: calc(var(--spacing-md) + var(--_frame));
}
.card[data-pressed] {
  transform: scale(var(--passenger-row-motion-press-scale));
  transition-duration: var(--_state), var(--_press-in);
}
/* focus ring: drawn by the row button's ::before, which covers the whole card (see .main::before) */
.main:focus-visible::before {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}
/* Figma passenger_row: the Cell content is padded 12 on the left (Cell's own 16 overridden), so the tile and the title
   line up with the data rows; doubled class to outrank \`.root[data-leading='40'] .content\` of Cell */
.card.card[data-state='empty'] > * > :first-child,
.card.card[data-state='error'] > * > :first-child {
  padding-left: var(--spacing-md);
}
/* the Cell inside an empty / error row keeps its own focus ring; the card gives the shape */
.card > button {
  border-radius: var(--_radius);
}

/* ------------------------------------------------------------- tile */
.tileBox {
  display: flex;
  flex: none;
  align-items: center;
  height: 40px; /* Figma: the 40 tile fills its 40 × 40 frame */
}
.tile {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--_tile);
  height: var(--_tile);
  border-radius: var(--radius-full); /* Figma Shape=Circle */
  background: var(--color-icon-accent);
  color: var(--control-icon-inverse);
}
.tile[data-empty] {
  background: var(--_tile-grey);
}

/* ------------------------------------------------------------- empty / error: Cell content */
.hint {
  color: var(--control-text-secondary);
  transition: color var(--_state) var(--passenger-row-motion-state-easing);
}
.hint[data-error] {
  color: var(--control-text-error);
}
.pill {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: flex-end;
  height: 32px; /* Figma: the Disclosure frame is 32 high with padding 8 */
  padding: 0 var(--spacing-sm);
}

/* ------------------------------------------------------------- data row */
.body {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-md);
  padding: var(--spacing-md) var(--spacing-sm) var(--spacing-md) var(--spacing-md); /* Figma document_card: left 12 since 23 дек 2026 */
}
/* Figma child master (966:43746): right padding 12 instead of 8 */
.card[data-category='child'] .body {
  padding-right: var(--spacing-md);
}
.main {
  display: flex;
  flex: 1 1 0;
  align-items: flex-start;
  gap: var(--spacing-md);
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font-family: inherit;
  text-align: left;
  cursor: pointer;
}
.main[data-static] {
  cursor: inherit;
}
.main:focus-visible {
  outline: none; /* the ring is drawn round the whole card, see .main:focus-visible::before */
}
/* the whole card is the target */
.main::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--_radius);
}
.text {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: var(--spacing-xs);
  min-width: 0;
  padding-right: var(--spacing-md);
}
.name {
  font: var(--font-im-16-m);
  line-height: round(1.2em, 1px); /* whole pixels like Figma (19.2 → 19), still scales with the font size */
  letter-spacing: var(--tracking-im-16-m);
  color: var(--control-text-default);
  overflow-wrap: anywhere;
}
.docText,
.docNumber {
  font: var(--font-im-14-r);
  line-height: round(1.15em, 1px); /* 16.1 → 16 */
  letter-spacing: var(--tracking-im-14-r);
  color: var(--control-text-secondary);
  overflow-wrap: anywhere;
}
.docs {
  display: flex;
  flex-direction: column;
}
.docRow {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-xs);
}
.docIcon {
  flex: none;
  color: var(--control-icon-tertiary);
  /* centre the 14 px glyph on the first text line (16 px) */
  margin-top: 1px;
}
.docText {
  flex: 1 1 0;
  min-width: 0;
}

/* ------------------------------------------------------------- trailing: pencil, dots, chevron */
.trail {
  position: relative;
  z-index: 1; /* above the whole-card target */
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 48px; /* Figma: glyph box 32 (padding 6 + icon 20) with padding 8 on both sides */
  height: 32px;
  margin: 0;
  padding: 0 var(--spacing-sm);
  border: 0;
  background: none;
  color: var(--control-icon-tertiary);
  cursor: pointer;
}
.trail[data-static] {
  cursor: inherit;
  pointer-events: none;
}
.trail::after {
  content: '';
  position: absolute;
  inset: -6px 0; /* 44 px target */
}
.trail:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: -2px;
  border-radius: var(--radius-md);
}
.trailGlyph {
  display: flex;
  transition:
    transform var(--_press-out) var(--passenger-row-motion-press-easing),
    opacity var(--_press-out) var(--passenger-row-motion-press-easing);
}
/* chevron (document_card Trailing=Chevron): 16 px glyph in a 32 px box, Figma 2097:2901 */
.trail[data-kind='chevron'] {
  width: 32px;
}
.trail[data-pressed] .trailGlyph {
  transform: scale(var(--passenger-row-motion-trail-press-scale));
  transition-duration: var(--_press-in);
}

/* reduced motion: no squeeze; the row fades a little instead (the selection frame still changes colour) */
@media (prefers-reduced-motion: reduce) {
  :global(:root:not([data-motion='normal'])) .card[data-pressed] {
    transform: none;
    opacity: var(--passenger-row-motion-press-reduced-opacity);
  }
  :global(:root:not([data-motion='normal'])) .trail[data-pressed] .trailGlyph {
    transform: none;
    opacity: var(--passenger-row-motion-press-reduced-opacity);
  }
}
:global(:root[data-motion='reduce']) .card[data-pressed] {
  transform: none;
  opacity: var(--passenger-row-motion-press-reduced-opacity);
}
:global(:root[data-motion='reduce']) .trail[data-pressed] .trailGlyph {
  transform: none;
  opacity: var(--passenger-row-motion-press-reduced-opacity);
}
`;export{n as c};
