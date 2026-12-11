import{j as n}from"./iframe-YIJmw91d.js";import{u as o,M as d,C as i,a}from"./blocks-C3vuk6uI.js";import{S as l,P as t,a as c,L as h,C as x,b as p}from"./HistoryCard.stories-DMZv3uWx.js";import{M as m,U as j}from"./DocTables-Ca34jma5.js";import{a as g}from"./Status-s_sBFZJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./figma-BZstJmpc.js";import"./FullWidthFrame-CtxgbQ7P.js";import"./Screen-C7oTYn7Q.js";import"./zhd-home-BMA2nJ7p.js";import"./date-DV2FWRgl.js";import"./HistoryCard-Dypedy_7.js";import"./cx-2dOUpm6k.js";import"./Pressable-ClRyiCul.js";import"./usePress-D7v9pq5_.js";import"./time-GGLynzOF.js";import"./Svg-D60_yklm.js";import"./SectionTitle-BDyHwyxS.js";import"./PillButton-BdlBb2xv.js";import"./arrows-DXedNShu.js";import"./tokens-DZspXd9J.js";const u=`/*
 * HistoryCard (Figma History_card 1208:5450): a vertical card, 180 wide (shrinks in a row), height hugs its content:
 * 104 with two detail lines. Padding 12 on all sides, gap 8 between the icon and the text, radius/lg, fill bg/sunken-subtle.
 * Icon 20 in control/icon/tertiary, title IM-14 M control/text/default (one line), details IM-14 R control/text/secondary
 * (16 high each, up to two lines).
 * Pressed (a proposal, Figma has none): control/bg/pressed and a slight sink.
 */
.root {
  --_press-in: calc(var(--history-card-motion-press-in-duration) * var(--motion-scale));
  --_press-out: calc(var(--history-card-motion-press-out-duration) * var(--motion-scale));
  --_w: 180px; /* no token: Figma History_card 1208:5450 width; in a row it shrinks with max-width */

  position: relative;
  display: flex;
  flex: none;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-sm);
  box-sizing: border-box;
  width: var(--_w);
  max-width: 100%;
  min-height: 44px;
  margin: 0;
  padding: var(--spacing-md);
  border: 0;
  border-radius: var(--radius-lg);
  background-color: var(--color-bg-sunken-subtle);
  color: var(--control-text-default);
  font: inherit;
  text-align: left;
  text-decoration: none;
  outline: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  user-select: none;
  -webkit-user-select: none;
  transition:
    transform var(--_press-out) var(--history-card-motion-press-easing),
    background-color var(--_press-out) var(--history-card-motion-press-easing);
}
.root[data-interactive] {
  cursor: pointer;
}
.root[data-pressed] {
  background-color: var(--control-bg-pressed);
  transform: scale(var(--history-card-motion-press-scale));
  transition-duration: var(--_press-in), var(--_press-in);
}
.root:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}
/* Reduced motion: no sink, the fill still changes */
@media (prefers-reduced-motion: reduce) {
  :global(:root:not([data-motion='normal'])) .root[data-pressed] {
    transform: none;
  }
}
:global(:root[data-motion='reduce']) .root[data-pressed] {
  transform: none;
}

.icon {
  display: flex;
  flex: none;
  color: var(--color-icon-tertiary);
}
.info {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
}
.title,
.line {
  display: block;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.title {
  font: var(--font-im-14-m);
  letter-spacing: var(--tracking-im-14-m);
  line-height: 20px; /* Figma: the title frame is 20 high */
  color: var(--control-text-default);
}
.details {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.line {
  font: var(--font-im-14-r);
  letter-spacing: var(--tracking-im-14-r);
  line-height: 16px; /* Figma: each detail line is 16 high */
  color: var(--control-text-secondary);
}
`;function s(r){const e={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...o(),...r.components};return n.jsxs(n.Fragment,{children:[n.jsx(d,{of:l}),`
`,n.jsx(e.h1,{id:"historycard",children:"HistoryCard"}),`
`,n.jsx(g,{value:"changed",since:"9 дек 2026",prodStory:"components-historycard--prod-v-1",children:"Карточка стала вертикальной, 180 px: иконка сверху, название и две строки даты и пассажиров. Строки можно не показывать."}),`
`,n.jsx(e.p,{children:"Недавний поиск: иконка часов, маршрут и под ним дата и число пассажиров, например «Бишкек — Балыкчы», «20 июн», «2 пассажира». Тап повторяет поиск."}),`
`,n.jsxs(e.p,{children:["Figma: ",n.jsx(e.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=1208-5450",rel:"nofollow",children:"History_card 1208:5450"}),", один компонент без вариантов."]}),`
`,n.jsx(i,{of:t}),`
`,n.jsx(a,{of:t}),`
`,n.jsx(e.h2,{id:"использование",children:"Использование"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`import { HistoryCard } from '@mtravel/ui';

// ЖД: транспорт, «пассажир»
<HistoryCard title="Бишкек — Балыкчы" date="20 июн" passengers="2 пассажира" onClick={() => repeat(search)} />

// «Выходные»: «участник»
<HistoryCard title="Казахстан" date="29 мая" passengers="1 участник" onClick={() => repeat(search)} />
`})}),`
`,n.jsxs(e.p,{children:["Дату пишем без дня недели: «20 июн», не «сб, 20 июн». Слова «пассажир» и «участник» передаёт экран: компонент текст не меняет. Строку можно убрать, не передав ",n.jsx(e.code,{children:"date"})," или ",n.jsx(e.code,{children:"passengers"}),"; тогда карточка ниже. Карточка сама ссылка (",n.jsx(e.code,{children:"href"}),", ",n.jsx(e.code,{children:"target"}),", ",n.jsx(e.code,{children:"rel"}),") или кнопка (",n.jsx(e.code,{children:"onClick"}),", получает настоящее событие). ",n.jsx(e.code,{children:"ref"}),", ",n.jsx(e.code,{children:"className"}),", ",n.jsx(e.code,{children:"style"})," и остальные атрибуты уходят на корень. В ряду по две карточки ширина ужимается под колонку."]}),`
`,n.jsx(i,{of:c}),`
`,n.jsx(i,{of:h}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Figma"}),n.jsx(e.th,{children:"Проп"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:["Icon (clock-nine Solid 20, ",n.jsx(e.code,{children:"icon/tertiary"}),")"]}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"icon"})," (по умолчанию часы)"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Title"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"title"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Show date / Date"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"date"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Show passengers / Passengers"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"passengers"})})]})]})]}),`
`,n.jsx(e.h2,{id:"кейсы",children:"Кейсы"}),`
`,n.jsx(e.p,{children:"Где в дизайне: «Главная» ЖД, блок «Продолжить поиск» (два последних поиска в ряд, 16 px отступы, 8 между карточками) и «Главная» «Выходных»."}),`
`,n.jsx(i,{of:x}),`
`,n.jsx(i,{of:p}),`
`,n.jsx(e.h2,{id:"состояния",children:"Состояния"}),`
`,n.jsxs(e.p,{children:["В Figma Pressed нет. Предложение: фон ",n.jsx(e.code,{children:"control/bg/pressed"})," и сжатие до 0.97 на касание, как у Button."]}),`
`,n.jsx(m,{prefix:"--history-card-"}),`
`,n.jsx(e.h2,{id:"без-токенов-в-ds",children:"Без токенов в DS"}),`
`,n.jsxs(e.p,{children:["Ширина 180 (",n.jsx(e.code,{children:"--_w"})," в CSS): в ряду карточка уменьшается, значит на экране 393 две карточки по 180 не влезают, и ряд идёт в колонки по ",n.jsx(e.code,{children:"minmax(0, 1fr)"}),"."]}),`
`,n.jsx(j,{css:u}),`
`,n.jsx(e.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Что"}),n.jsx(e.th,{children:"Решение"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Текст пассажиров в Figma «2 пассажира»"}),n.jsx(e.td,{children:"в «Выходных» передаём «участник» через проп, компонент не меняем"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Строки Figma IM-14 R, в прежней версии IM-12 R"}),n.jsx(e.td,{children:"IM-14 R, как в Figma"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Иконка tertiary (в прежней версии secondary)"}),n.jsx(e.td,{children:"tertiary, как в Figma"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Кейс «Казахстан» / «29 мая · 1 участник»"}),n.jsx(e.td,{children:"продуктовый, в «В проде · v1» (старая версия)"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Ширина 180 и две карточки в ряд"}),n.jsx(e.td,{children:"в Figma ряд 2 × 180 + зазор не влезает в 361; карточка сжимается"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Кейсы в Figma (2084:678)"}),n.jsx(e.td,{children:"не найдены в файле, кейсы собраны по документации"})]})]})]}),`
`,n.jsx(e.h2,{id:"доступность",children:"Доступность"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Высота не меньше 44 px (фактически от 72 до 104)."}),`
`,n.jsx(e.li,{children:"Имя кнопки складывается из всех строк: «Бишкек — Балыкчы 20 июн 2 пассажира»."}),`
`,n.jsxs(e.li,{children:["Фокус с клавиатуры обводится рамкой ",n.jsx(e.code,{children:"border/focus"}),"."]}),`
`]})]})}function W(r={}){const{wrapper:e}={...o(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(s,{...r})}):s(r)}export{W as default};
