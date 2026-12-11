import{j as n}from"./iframe-YIJmw91d.js";import{u as s,M as i,C as r,a as d}from"./blocks-C3vuk6uI.js";import{S as c,P as o,L as l,a as h,C as x,b as m}from"./SeatMap.stories-Bn5IQ-wX.js";import{M as p,U as j}from"./DocTables-Ca34jma5.js";import{a as u}from"./Status-s_sBFZJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./date-DV2FWRgl.js";import"./Phone-Bzvtlp3G.js";import"./mergeRefs-QEmuf3n-.js";import"./cx-2dOUpm6k.js";import"./usePress-D7v9pq5_.js";import"./zhd-cars-BXvvSuDj.js";import"./Svg-D60_yklm.js";import"./people-C7XPdD_A.js";import"./SectionTitle-BDyHwyxS.js";import"./PillButton-BdlBb2xv.js";import"./Pressable-ClRyiCul.js";import"./arrows-DXedNShu.js";import"./FloatingContainer-1ptVLCCO.js";import"./useKeyboardInset-D1-bWhiI.js";import"./FloatingPrice-DV75xfyX.js";import"./PromoBadge-XevW5OkN.js";import"./OldPrice-PB95bQyu.js";import"./Button-Bl1F7_F8.js";import"./motion-C-Q-avtg.js";import"./Spinner-CaPGPlnp.js";import"./SegmentControl-CKq6vZj5.js";import"./useControllableState-C5VqL1f7.js";import"./useInstantAfterKey-DRJV4y8l.js";import"./tokens-DZspXd9J.js";const g=`/*
 * SeatMap (Figma car_scheme 424:11894): a frame 300 × (940 | 990 | 1006 | 1082) or 200 × 790 with the body outline,
 * the cabin («Салон», white) and absolutely placed parts. Seat 44 / 32, chair 46.2 × 40.7, number IM-14 S / IM-12 S.
 */
.root {
  /* Figma 481:17383 «Салон»: radius 15 — no DS token (radius/lg is 16) */
  --_salon-radius: 15px; /* no token: Figma 481:17383 «Салон» radius 15 (radius/lg is 16) */
  --_press-in: calc(var(--seat-map-motion-press-in-duration) * var(--motion-scale));
  --_press-out: calc(var(--seat-map-motion-press-out-duration) * var(--motion-scale));
  --_select: calc(var(--seat-map-motion-select-duration) * var(--motion-scale));
  --_limit: calc(var(--seat-map-motion-limit-duration) * var(--motion-scale));
  /* focus ring of a seat: ≈ the corner of the chair, no DS token */
  --_focus-radius: var(--radius-md);

  position: relative;
  box-sizing: border-box;
  max-width: 100%;
  /* the map is wider than a narrow window: it scrolls sideways inside itself, never the page */
  overflow-x: auto;
  overscroll-behavior-x: contain;
}
.root[data-scrolls] {
  max-height: var(--_max-h);
  overflow-y: auto;
  /* vertical scroll continues into the page at the ends; sideways never leaks */
  overscroll-behavior-y: auto;
  -webkit-overflow-scrolling: touch;
}
.root[data-scrolls]:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: -2px;
}

.frame {
  position: relative;
  flex: none;
  margin-inline: auto;
}
.body {
  position: absolute;
  inset: 0;
  fill: var(--control-bg-accent);
  opacity: 0.25; /* Figma 481:17383 «Корпус»: the outline is control/bg/accent at 25 % */
  pointer-events: none;
}
.salon {
  position: absolute;
  border-radius: var(--_salon-radius);
  background-color: var(--color-bg-surface);
  pointer-events: none;
}
.divider {
  position: absolute;
  height: 1px;
  background-color: var(--divider-border-default);
  pointer-events: none;
}

/* ---------- Seat (uz_seat) */
.seat {
  --_chair: var(--color-bg-sunken-strong);
  --_num: var(--control-text-default);
  position: relative;
  display: inline-block;
  flex: none;
  box-sizing: border-box;
  width: 44px;
  height: 44px;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  cursor: pointer;
  outline: none;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  transition: transform var(--_press-out) var(--seat-map-motion-press-easing);
  /* keyboard focus scrolls the seat clear of a bar pinned to the bottom (FloatingContainer) */
  scroll-margin-block: var(--seat-map-scroll-margin, 120px);
  /* the focus ring follows the chair, not the 44 px square */
  border-radius: var(--_focus-radius);
}
.inner {
  position: absolute;
  inset: 0;
  display: block;
  pointer-events: none;
}
.frame > .seat,
.frame > .compartment {
  position: absolute;
}
.seat[data-size='32'] {
  width: 32px;
  height: 32px;
}
/* a 32 px seat gets a larger target; the 8 px gap between seats allows 40 px at most */
.seat[data-size='32']::after {
  content: '';
  position: absolute;
  inset: -4px;
}
span.seat {
  cursor: default;
}
.chair {
  position: absolute;
  left: -1.1px; /* Figma 481:17377: the chair is 46.2 wide, centred on the 44 box */
  top: 0.3px;
  width: 46.2px;
  height: 40.7px;
  fill: var(--_chair);
  transition: fill var(--_select) var(--seat-map-motion-select-easing);
  pointer-events: none;
}
.seat[data-back='top'] .chair {
  top: 2.8px;
  transform: scaleY(-1); /* the same chair turned over: the back at the bottom */
}
.seat[data-size='32'] .chair {
  left: 0;
  top: 0;
  width: 32px;
  height: 29px;
}
.seat[data-size='32'][data-back='top'] .chair {
  top: 3px;
}
.number {
  position: absolute;
  left: 3px;
  top: 11px; /* Figma: calc(50% - 11px) */
  width: 38px;
  text-align: center;
  font: var(--font-im-14-s);
  letter-spacing: var(--tracking-im-14-s);
  color: var(--_num);
  transition: color var(--_select) var(--seat-map-motion-select-easing);
  pointer-events: none;
}
.seat[data-back='top'] .number {
  top: 19px; /* calc(50% - 3px) */
}
.seat[data-size='32'] .number {
  left: 1px;
  top: 7px;
  width: 30px;
  font: var(--font-im-12-s);
  letter-spacing: var(--tracking-im-12-s);
}
.seat[data-size='32'][data-back='top'] .number {
  top: 13px;
}

.seat[data-state='selected'] {
  --_chair: var(--control-bg-accent);
  --_num: var(--control-text-inverse);
}
.seat[aria-disabled='true'] {
  cursor: default;
}
.seat[data-state='occupied'] {
  --_chair: var(--control-bg-disabled);
  --_num: var(--control-text-disabled);
  cursor: default;
}
.seat[data-pressed] {
  transform: scale(var(--seat-map-motion-press-scale));
  transition-duration: var(--_press-in);
  transition-timing-function: var(--motion-ease-out);
}
button.seat:focus-visible,
button.compartment:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}

/* the tap was refused (limit, occupied seat): the inner element shakes once with \`transform: translateX()\`, so the outer
   seat keeps its own pressed scale and release transition. Two alternating names restart it on every tap. */
.seat[data-nudge='0'] > .inner,
.compartment[data-nudge='0'] > .compartmentInner {
  animation: nudge-a var(--_limit) var(--motion-ease-out);
}
.seat[data-nudge='1'] > .inner,
.compartment[data-nudge='1'] > .compartmentInner {
  animation: nudge-b var(--_limit) var(--motion-ease-out);
}
@keyframes nudge-a {
  0%,
  100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(calc(var(--seat-map-motion-limit-distance) * -1));
  }
  60% {
    transform: translateX(var(--seat-map-motion-limit-distance));
  }
}
@keyframes nudge-b {
  0%,
  100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(calc(var(--seat-map-motion-limit-distance) * -1));
  }
  60% {
    transform: translateX(var(--seat-map-motion-limit-distance));
  }
}

/* ---------- Compartment (uz_compartment) */
.compartment {
  --_bg: var(--color-bg-surface);
  --_border: var(--divider-border-default);
  --_text: var(--color-text-primary);
  --_sofa: var(--color-bg-sunken-strong);
  --_table: var(--color-bg-sunken-subtle);
  --_table-text: var(--color-text-tertiary);
  position: relative;
  display: flex;
  flex: none;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  margin: 0;
  padding: var(--spacing-sm) var(--spacing-lg);
  border: 1px solid var(--_border);
  border-radius: var(--radius-md);
  background-color: var(--_bg);
  color: var(--_text);
  font: inherit;
  cursor: pointer;
  outline: none;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    transform var(--_press-out) var(--seat-map-motion-press-easing),
    background-color var(--_select) var(--seat-map-motion-select-easing),
    border-color var(--_select) var(--seat-map-motion-select-easing),
    color var(--_select) var(--seat-map-motion-select-easing);
}
span.compartment {
  cursor: default;
}
.compartment {
  scroll-margin-block: var(--seat-map-scroll-margin, 120px);
}
.compartment[data-state='selected'] {
  --_bg: var(--control-bg-accent);
  --_border: var(--control-bg-accent);
  --_text: var(--control-text-inverse);
  --_sofa: var(--control-bg-on-surface); /* Figma 423:11407: the sofas of the selected compartment are white */
}
.compartment[data-state='occupied'] {
  --_bg: var(--control-bg-disabled);
  --_border: var(--control-bg-disabled);
  --_text: var(--control-text-disabled);
  --_table: var(--color-bg-sunken-strong);
  --_table-text: var(--control-text-disabled);
  cursor: default;
}
.compartment[data-pressed] {
  transform: scale(var(--seat-map-motion-press-scale));
  transition-duration: var(--_press-in);
  transition-timing-function: var(--motion-ease-out);
}
.compartmentInner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.compartmentLabel {
  font: var(--font-im-12-m);
  letter-spacing: var(--tracking-im-12-m);
  white-space: nowrap;
}
.compartmentTable {
  background-color: var(--_table);
  color: var(--_table-text);
}
.sofa {
  display: block;
  flex: none;
  width: 72px;
  height: 28px;
  fill: var(--_sofa, var(--color-bg-sunken-strong));
  transition: fill var(--_select) var(--seat-map-motion-select-easing);
}
.sofa[data-flip] {
  transform: scaleY(-1);
}

/* ---------- Table, WC, service */
.table {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  border-radius: var(--radius-xs);
  background-color: var(--color-bg-sunken-subtle);
  color: var(--color-text-tertiary);
  font: var(--font-im-12-r);
  letter-spacing: var(--tracking-im-12-r);
  pointer-events: none;
}
.table[data-label]::before {
  content: attr(data-label);
}
.wc {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  border: 1px solid var(--divider-border-default);
  color: var(--control-text-disabled);
  font: var(--font-im-16-r);
  letter-spacing: var(--tracking-im-16-r);
  pointer-events: none;
}
.wc[data-side='right'] {
  border-right: 0;
}
.wc[data-side='left'] {
  border-left: 0;
}
.service {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  --_service-radius: 8px; /* no token: Figma uz_service 423:11385 radius 8 */
  border-radius: var(--_service-radius);
  color: var(--control-icon-disabled);
  pointer-events: none;
}
.service > svg {
  display: block;
  width: 20px;
  height: 20px;
}

.live {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* Reduced motion: no scale or shake; the pressed seat dims, a refused seat blinks. The blink is on the inner wrapper
   (chair + number), not on the button, so it never fights the pressed dimming of the button. */
@media (prefers-reduced-motion: reduce) {
  :global(:root:not([data-motion='normal'])) .seat,
  :global(:root:not([data-motion='normal'])) .compartment {
    transition-property: opacity, background-color, border-color, color;
    transition-duration: var(--_press-in), var(--_select), var(--_select), var(--_select);
  }
  :global(:root:not([data-motion='normal'])) .seat[data-pressed],
  :global(:root:not([data-motion='normal'])) .compartment[data-pressed] {
    transform: none;
    opacity: var(--seat-map-motion-press-reduced-opacity);
  }
  :global(:root:not([data-motion='normal'])) .seat[data-nudge],
  :global(:root:not([data-motion='normal'])) .compartment[data-nudge] {
    animation: none;
  }
  :global(:root:not([data-motion='normal'])) [data-nudge='0'] > .inner,
  :global(:root:not([data-motion='normal'])) [data-nudge='0'] > .compartmentInner {
    animation: blink-a var(--_limit) var(--motion-ease-standard);
  }
  :global(:root:not([data-motion='normal'])) [data-nudge='1'] > .inner,
  :global(:root:not([data-motion='normal'])) [data-nudge='1'] > .compartmentInner {
    animation: blink-b var(--_limit) var(--motion-ease-standard);
  }
}
:global(:root[data-motion='reduce']) .seat,
:global(:root[data-motion='reduce']) .compartment {
  transition-property: opacity, background-color, border-color, color;
  transition-duration: var(--_press-in), var(--_select), var(--_select), var(--_select);
}
:global(:root[data-motion='reduce']) .seat[data-pressed],
:global(:root[data-motion='reduce']) .compartment[data-pressed] {
  transform: none;
  opacity: var(--seat-map-motion-press-reduced-opacity);
}
:global(:root[data-motion='reduce']) .seat[data-nudge],
:global(:root[data-motion='reduce']) .compartment[data-nudge] {
  animation: none;
}
:global(:root[data-motion='reduce']) [data-nudge='0'] > .inner,
:global(:root[data-motion='reduce']) [data-nudge='0'] > .compartmentInner {
  animation: blink-a var(--_limit) var(--motion-ease-standard);
}
:global(:root[data-motion='reduce']) [data-nudge='1'] > .inner,
:global(:root[data-motion='reduce']) [data-nudge='1'] > .compartmentInner {
  animation: blink-b var(--_limit) var(--motion-ease-standard);
}
@keyframes blink-a {
  50% {
    opacity: 0.4;
  }
}
@keyframes blink-b {
  50% {
    opacity: 0.4;
  }
}
`;function a(t){const e={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s(),...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(i,{of:c}),`
`,n.jsx(e.h1,{id:"seatmap",children:"SeatMap"}),`
`,n.jsx(u,{value:"new",since:"9 дек 2026",children:"Компонент не в проде. Код не менялся; ссылки на Figma переведены на DS (car_scheme 2097:1402, uz_seat 2097:1299). Кейсы «Выбор места» приведены к docs/zhd/08: подпись только количеством, без «Итого» и счётчика."}),`
`,n.jsx(e.p,{children:"Схема вагона, на которой пассажир выбирает места. Четыре типа (Стандарт, Люкс, VIP, VIP-купе) в двух размерах (300 для экрана, 200 для шторки). Тап по свободному месту выбирает его, второй тап снимает, занятые места недоступны."}),`
`,n.jsxs(e.p,{children:["Figma (DS, раздел «Схема вагона» 2111:3415): ",n.jsx(e.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-1402",rel:"nofollow",children:"car_scheme 2097:1402"}),", ",n.jsx(e.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-1299",rel:"nofollow",children:"uz_seat 2097:1299"}),", uz_compartment 2097:1343, uz_table 2097:1336, uz_wc 2097:1338, uz_service 2097:2894."]}),`
`,n.jsx(r,{of:o}),`
`,n.jsx(d,{of:o}),`
`,n.jsx(e.h2,{id:"использование",children:"Использование"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`import { SeatMap } from '@mtravel/ui';

const [selected, setSelected] = useState<number[]>([]);

<SeatMap
  carType="standard"
  occupied={[3, 4, 17]}
  selected={selected}
  onSelectedChange={setSelected}
  maxSelected={2}
  onLimitReached={(change, message) => showSnackbar(message)}
/>
`})}),`
`,n.jsxs(e.p,{children:["Без ",n.jsx(e.code,{children:"selected"})," карта сама хранит выбор (",n.jsx(e.code,{children:"defaultSelected"})," задаёт начало). ",n.jsx(e.code,{children:"onSelectedChange(selected, change)"})," получает массив в порядке выбора и описание последнего тапа: ",n.jsx(e.code,{children:"select"}),", ",n.jsx(e.code,{children:"deselect"}),", ",n.jsx(e.code,{children:"replace"})," или ",n.jsx(e.code,{children:"blocked"}),". Номера мест те же, что напечатаны на схеме; у VIP-купе это номера купе, выбирается купе целиком."]}),`
`,n.jsxs(e.p,{children:["Детали карты можно взять отдельно: ",n.jsx(e.code,{children:"Seat"}),", ",n.jsx(e.code,{children:"Compartment"}),", ",n.jsx(e.code,{children:"SeatTable"}),", ",n.jsx(e.code,{children:"SeatWc"}),", ",n.jsx(e.code,{children:"SeatService"}),", ",n.jsx(e.code,{children:"Sofa"}),". Без ",n.jsx(e.code,{children:"onPress"})," они картинки."]}),`
`,n.jsx(e.h2,{id:"лимит-мест",children:"Лимит мест"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"maxSelected"})," равен числу пассажиров. Когда лимит достигнут, тап по ещё одному свободному месту делает одно из двух, выбирает ",n.jsx(e.code,{children:"limitBehavior"}),":"]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsxs(e.strong,{children:[n.jsx(e.code,{children:"replace"})," (по умолчанию):"]})," новое место занимает место самого раннего выбранного, прежнее отпускается. Выбор: пассажир, который передумал, делает один тап вместо двух (сначала снять, потом выбрать), и никогда не упирается в «ничего не происходит»."]}),`
`,n.jsxs(e.li,{children:[n.jsxs(e.strong,{children:[n.jsx(e.code,{children:"block"}),":"]})," выбор не меняется, нажатое место качнётся (≤ 240 мс). Подходит, когда место за пассажиром закреплено и менять его нельзя."]}),`
`]}),`
`,n.jsxs(e.p,{children:["Ответ карты в обоих случаях: отпущенное место плавно меняет цвет, у отказа место «качает головой», скринридер слышит «Место 7 выбрано вместо места 5» или «Можно выбрать не больше 2 мест» (",n.jsx(e.code,{children:'role="status"'}),"), а ",n.jsx(e.code,{children:"onLimitReached(change, message)"})," получает тот же текст, чтобы показать его Snackbar."]}),`
`,n.jsx(r,{of:l}),`
`,n.jsx(e.h2,{id:"состояния",children:"Состояния"}),`
`,n.jsx(r,{of:h}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Figma"}),n.jsx(e.th,{children:"Проп"}),n.jsx(e.th,{children:"Кресло"}),n.jsx(e.th,{children:"Номер"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"uz_seat Free"}),n.jsxs(e.td,{children:["номера нет в ",n.jsx(e.code,{children:"occupied"})," и в выборе"]}),n.jsx(e.td,{children:n.jsx(e.code,{children:"bg/sunken-strong"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"control/text/default"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"uz_seat Selected"}),n.jsxs(e.td,{children:["номер в ",n.jsx(e.code,{children:"selected"})]}),n.jsx(e.td,{children:n.jsx(e.code,{children:"control/bg/accent"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"control/text/inverse"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"uz_seat Occupied"}),n.jsxs(e.td,{children:["номер в ",n.jsx(e.code,{children:"occupied"})]}),n.jsx(e.td,{children:n.jsx(e.code,{children:"control/bg/disabled"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"control/text/disabled"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"uz_compartment Free / Selected / Occupied"}),n.jsx(e.td,{children:"то же для купе"}),n.jsxs(e.td,{children:["белая карточка с рамкой / ",n.jsx(e.code,{children:"control/bg/accent"}),", диваны белые / ",n.jsx(e.code,{children:"control/bg/disabled"})]}),n.jsx(e.td,{children:"как у места"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Size 44 / 32"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"size"})," 300 / 200"]}),n.jsx(e.td,{children:"кресло 46.2 × 40.7 / 32 × 29"}),n.jsx(e.td,{children:"IM-14 S / IM-12 S"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Back Bottom / Top"}),n.jsx(e.td,{children:"по схеме"}),n.jsx(e.td,{children:"кресло перевёрнуто у рядов перед столом"}),n.jsx(e.td,{})]})]})]}),`
`,n.jsx(e.h2,{id:"анимация",children:"Анимация"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Нажатие:"})," место сжимается до 0.9 сразу, как палец коснулся (100 мс), возвращается за 240 мс."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Выбор и снятие:"})," заливка кресла и цвет номера меняются за 160 мс (",n.jsx(e.code,{children:"ease"}),"). Только цвет, поэтому быстрые тапы разворачиваются с того места, где остановились."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Отказ (лимит, занятое место):"})," качание на 3 px, 240 мс; анимируется отдельное свойство ",n.jsx(e.code,{children:"translate"}),", оно складывается с нажатым ",n.jsx(e.code,{children:"scale"})," и не сбрасывает его."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Reduced motion:"})," вместо сжатия место бледнеет, вместо качания мигает внутренняя часть места (кресло и номер), а не сама кнопка."]}),`
`]}),`
`,n.jsx(p,{prefix:"--seat-map-"}),`
`,n.jsx(e.h2,{id:"прокрутка",children:"Прокрутка"}),`
`,n.jsxs(e.p,{children:["Схема высокая (940–1082 px). С ",n.jsx(e.code,{children:"maxHeight"})," она прокручивается в своём окне: вертикальный жест в конце окна передаётся странице, горизонтальный страницу не двигает (",n.jsx(e.code,{children:"overscroll-behavior-x: contain"}),"). Окно получает фокус с клавиатуры. Без ",n.jsx(e.code,{children:"maxHeight"})," карта растёт по высоте вагона и страницу прокручивает экран, как в Figma."]}),`
`,n.jsx(e.h2,{id:"кейсы",children:"Кейсы"}),`
`,n.jsx(e.p,{children:"Где в дизайне: экран «Выбор места» (страница 1488:188154, Итерация 2). Схема в ЖД-файле стоит как экземпляр DS. Кейсы «Выбор места» и «типы вагонов» ведут по docs/zhd/08: Стандарт вагон 3 (52 места), Люкс вагон 10 (51), VIP вагон 12 (48), VIP-купе вагон 15 (6 купе)."}),`
`,n.jsx(r,{of:x}),`
`,n.jsx(r,{of:m}),`
`,n.jsx(e.p,{children:"В первом кейсе занято 6 мест из 52, свободно 46 (данные «Вагон 3»). Подпись под суммой считает только места: «2 места», без номеров."}),`
`,n.jsx(e.h2,{id:"props",children:"Props"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Prop"}),n.jsx(e.th,{children:"Figma"}),n.jsx(e.th,{children:"Что делает"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"carType"})}),n.jsx(e.td,{children:"Type"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"standard"}),", ",n.jsx(e.code,{children:"lux"}),", ",n.jsx(e.code,{children:"vip"}),", ",n.jsx(e.code,{children:"vipCoupe"})]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"size"})}),n.jsx(e.td,{children:"Size"}),n.jsx(e.td,{children:"300 (по умолчанию) или 200"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"occupied"})}),n.jsx(e.td,{children:"Occupied"}),n.jsx(e.td,{children:"номера занятых мест, они disabled"})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:[n.jsx(e.code,{children:"selected"}),", ",n.jsx(e.code,{children:"defaultSelected"}),", ",n.jsx(e.code,{children:"onSelectedChange"})]}),n.jsx(e.td,{children:"Selected"}),n.jsx(e.td,{children:"управляемый и неуправляемый выбор"})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:[n.jsx(e.code,{children:"maxSelected"}),", ",n.jsx(e.code,{children:"limitBehavior"}),", ",n.jsx(e.code,{children:"onLimitReached"})]}),n.jsx(e.td,{children:"—"}),n.jsx(e.td,{children:"лимит мест, см. выше"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"disabled"})}),n.jsx(e.td,{children:"—"}),n.jsx(e.td,{children:"схема только показывает"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"maxHeight"})}),n.jsx(e.td,{children:"—"}),n.jsx(e.td,{children:"высота окна прокрутки"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"label"})}),n.jsx(e.td,{children:"—"}),n.jsx(e.td,{children:"имя группы, «Схема вагона»"})]})]})]}),`
`,n.jsx(e.h2,{id:"доступность",children:"Доступность"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Каждое место ",n.jsx(e.code,{children:"<button>"})," с именем «Место 23, свободно | занято | выбрано»; купе: «Купе 3, свободно». Состояние в имени, ",n.jsx(e.code,{children:"aria-pressed"})," нет: иначе скринридер читает его дважды («выбрано, нажата»), и они могут разойтись."]}),`
`,n.jsxs(e.li,{children:["Занятые места ",n.jsx(e.code,{children:'aria-disabled="true"'}),", не ",n.jsx(e.code,{children:"disabled"}),": остаются в фокусе, тап по ним отвечает «Место 3 занято» и качает место. С ",n.jsx(e.code,{children:"disabled"})," у всей схемы так же: кнопки остаются, фокус не пропадает посреди оплаты."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Клавиатура:"})," одна точка Tab (roving tabindex). Стрелки двигают на ближайшее место в этом направлении по координатам схемы, Home и End на первое и последнее, PageUp и PageDown на 3 ряда, Tab выходит из схемы. Enter и пробел выбирают. Сама группа не фокусируется."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Фокус под панелью:"})," у мест ",n.jsx(e.code,{children:"scroll-margin-block"})," 120 px (переменная ",n.jsx(e.code,{children:"--seat-map-scroll-margin"}),"); у прокручиваемого родителя с закреплённой панелью задайте ",n.jsx(e.code,{children:"scroll-padding-bottom"})," по высоте панели."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Объявления:"})," каждый выбор и снятие пишут в ",n.jsx(e.code,{children:'role="status"'}),": «Место 1 выбрано, выбрано 1 из 2». Строка очищается через секунду; одинаковый текст подряд отличается невидимым символом, чтобы прочитаться снова."]}),`
`,n.jsxs(e.li,{children:["Цель нажатия 44 px у мест размера 300. ",n.jsx(e.strong,{children:"Размер 200"})," (кресло 32 px, зазор 4 px) даёт только 40 px: используйте его только в шторке, на экране размер 300."]}),`
`,n.jsxs(e.li,{children:["Фокус: синяя рамка ",n.jsx(e.code,{children:"border/focus"})," с радиусом 12, следует за креслом."]}),`
`]}),`
`,n.jsx(e.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Что"}),n.jsx(e.th,{children:"В Figma"}),n.jsx(e.th,{children:"В коде"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Радиус салона 15, uz_service 8, кресло 46.2 × 40.7"}),n.jsx(e.td,{children:"токенов нет"}),n.jsxs(e.td,{children:["переменные компонента ",n.jsx(e.code,{children:"--_salon-radius"})," и т.д."]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Выбранное место"}),n.jsxs(e.td,{children:["нарисовано: кресло ",n.jsx(e.code,{children:"control/bg/accent"}),", номер белый"]}),n.jsx(e.td,{children:"как в Figma"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Размеры 200"}),n.jsx(e.td,{children:"Люкс, VIP, VIP-купе, Стандарт"}),n.jsx(e.td,{children:"сняты с мастеров; позиции сервисов VIP 200 и Проводника VIP-купе 200 взяты из макета, а средняя иконка VIP 200 (x 84) выведена по соседним"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Диван и стол в VIP-купе"}),n.jsx(e.td,{children:"рисуются внутри кадра купе (не экземпляр uz_compartment)"}),n.jsxs(e.td,{children:["то же ",n.jsx(e.code,{children:"Compartment"}),", с размерами 262 × 140 и 162 × 110"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Высота схемы"}),n.jsx(e.td,{children:"940 / 990 / 1006 / 1082, 747 / 790 / 770 / 878"}),n.jsx(e.td,{children:"совпадает, считается из раскладки"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Номера Люкса и VIP"}),n.jsx(e.td,{children:"в «Мой заказ» цифры 1–20 и 17–34"}),n.jsx(e.td,{children:"на схеме 51 и 48 мест, как в мини-схеме карточки"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Места 32 px в шторке"}),n.jsx(e.td,{children:"—"}),n.jsx(e.td,{children:"цель нажатия 40 px, размер 200 только для шторок"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Стандарт в документах"}),n.jsx(e.td,{children:"52 места, по 2+2"}),n.jsx(e.td,{children:"52, как в Figma"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Выбранное место в ЖД-файле"}),n.jsxs(e.td,{children:["382:15290: ",n.jsx(e.code,{children:"control/bg/selected"})," #2E2E2E"]}),n.jsxs(e.td,{children:["DS и код: ",n.jsx(e.code,{children:"control/bg/accent"})," #2787FB. ",n.jsx(e.strong,{children:"Вопрос: какой цвет выбранного места в продукте"})]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Лимит мест"}),n.jsx(e.td,{children:"docs/zhd/08: лимит = число пассажиров"}),n.jsx(e.td,{children:"в кейсе лимит 2 и поведение «замена первого». Что делать при лишнем месте, доки не выбирают (Q-11)"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Номера вагонов"}),n.jsx(e.td,{children:"Люкс 10, VIP 12 в docs/zhd/08"}),n.jsx(e.td,{children:"в данных те же номера; в других доках VIP 2 и Люкс 9 (Q-12)"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Контраст белого номера на выбранном месте"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"control/text/inverse"})," на ",n.jsx(e.code,{children:"control/bg/accent"}),": 3.53:1 (нужно 4.5)"]}),n.jsxs(e.td,{children:["как в Figma, ",n.jsx(e.strong,{children:"вопрос дизайнеру"})]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Контраст кресла на белом салоне"}),n.jsx(e.td,{children:"свободное 1.2:1, занятое 1.08:1 (для не-текста нужно 3:1)"}),n.jsxs(e.td,{children:["как в Figma, ",n.jsx(e.strong,{children:"вопрос дизайнеру"}),"; номер на кресле даёт текст"]})]})]})]}),`
`,n.jsx(j,{css:g})]})}function N(t={}){const{wrapper:e}={...s(),...t.components};return e?n.jsx(e,{...t,children:n.jsx(a,{...t})}):a(t)}export{N as default};
