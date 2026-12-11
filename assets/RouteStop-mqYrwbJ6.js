import{j as n}from"./iframe-YIJmw91d.js";import{u as s,M as o,C as d,a as l}from"./blocks-C3vuk6uI.js";import{R as c,P as r,S as h,C as a}from"./RouteStop.stories-CR584W97.js";import{U as x}from"./DocTables-Ca34jma5.js";import{a as j}from"./Status-s_sBFZJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./RouteStop-DD1Cmku8.js";import"./cx-2dOUpm6k.js";import"./date-DV2FWRgl.js";import"./Caption-C2s5GTuV.js";import"./zhd-orders-CXSRyZqZ.js";import"./tokens-DZspXd9J.js";const p=`/*
 * RouteStop (Figma route_stop 1334:38185). Row: time 120 | timeline 10 | station (fluid), gap 12 (spacing/md).
 * Both text columns end with padding 16 (spacing/lg), so a row with two lines is 55 high and the timeline lines of
 * stacked rows meet.
 */
.root {
  --_dot: 10px; /* Figma 10 — no token, geometry of the timeline */
  --_line: 2px; /* Figma 2 — no token */
  --_up: 5px; /* Figma: the short line above the dot, hidden on the first stop */

  display: flex;
  align-items: flex-start;
  gap: var(--spacing-md);
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
}

.time {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: var(--spacing-xs);
  box-sizing: border-box;
  width: 120px; /* no token: Figma 120 */
  padding-bottom: var(--spacing-lg);
}
.clock {
  font: var(--font-im-16-sb);
  line-height: round(1.2em, 1px); /* whole pixels like Figma (19.2 → 19), still scales with the font size */
  letter-spacing: var(--tracking-im-16-sb);
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
}
.sub {
  font: var(--font-im-14-r);
  line-height: round(1.15em, 1px); /* 16.1 → 16 */
  letter-spacing: var(--tracking-im-14-r);
  color: var(--color-text-secondary);
  overflow-wrap: anywhere;
}

.line {
  display: flex;
  flex: none;
  flex-direction: column;
  align-items: center;
  align-self: stretch;
  width: var(--_dot);
}
.up,
.down {
  display: block;
  flex: none;
  width: var(--_line);
  background: var(--divider-border-default);
}
.up {
  height: var(--_up);
}
.down {
  flex: 1 1 0;
  min-height: 1px;
}
.up[data-hidden],
.down[data-hidden] {
  opacity: 0; /* keeps the geometry of Figma (the line is there, invisible), so all dots sit at the same height */
}
.dot {
  flex: none;
  box-sizing: border-box;
  width: var(--_dot);
  height: var(--_dot);
  border: var(--_line) solid var(--divider-border-default);
  border-radius: var(--radius-full);
  background: var(--color-bg-surface);
}
/* the ends of the route: a filled dot (Figma Type=Отправление) */
.root[data-type='departure'] .dot,
.root[data-type='arrival'] .dot {
  background: var(--divider-border-default);
}

.station {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: var(--spacing-xs);
  min-width: 0;
  padding-bottom: var(--spacing-lg);
}
.name {
  font: var(--font-im-16-m);
  line-height: round(1.2em, 1px);
  letter-spacing: var(--tracking-im-16-m);
  color: var(--color-text-primary);
  overflow-wrap: anywhere;
}

/* Прибытие (Figma 1334:38174, 361 × 39): the route ends here, so no line below and no 16 px of padding under the texts */
.root[data-type='arrival'] .time,
.root[data-type='arrival'] .station {
  padding-bottom: 0;
}
`;function i(t){const e={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s(),...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(o,{of:c}),`
`,n.jsx(e.h1,{id:"routestop",children:"RouteStop"}),`
`,n.jsx(j,{value:"new",since:"9 дек 2026",children:"Строка маршрута поезда (DS route_stop 2097:2163) с интервалом стоянки «08:15 — 08:17». Не в проде, нужна для ЖД-маршрута."}),`
`,n.jsx(e.p,{children:"Строка маршрута поезда: время слева, точка на линии, станция справа. Три типа: Отправление, Остановка, Прибытие. Строки ставятся друг под другом без отступов, линия между точками получается сплошной."}),`
`,n.jsx(d,{of:r}),`
`,n.jsx(l,{of:r}),`
`,n.jsx(e.h2,{id:"использование",children:"Использование"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`import { RouteStop } from '@mtravel/ui';

<RouteStop type="departure" time="07:45" caption="сб, 20 июн" station="Бишкек" stationRef="Бишкек-2" />
<RouteStop type="stop" time="08:15" timeTo="08:17" caption="2 мин" station="Кант" stationRef="Бишкек-2" />
`})}),`
`,n.jsx(e.h2,{id:"состояния",children:"Состояния"}),`
`,n.jsx(d,{of:h}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Figma Type"}),n.jsx(e.th,{children:n.jsx(e.code,{children:"type"})}),n.jsx(e.th,{children:"Точка"}),n.jsx(e.th,{children:"Линии"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Отправление"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"departure"})}),n.jsxs(e.td,{children:["закрашена ",n.jsx(e.code,{children:"divider/border/default"})]}),n.jsx(e.td,{children:"сверху скрыта, снизу есть"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Остановка"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"stop"})}),n.jsxs(e.td,{children:["белая, рамка 2 px ",n.jsx(e.code,{children:"divider/border/default"})]}),n.jsx(e.td,{children:"обе"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Прибытие"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"arrival"})}),n.jsx(e.td,{children:"закрашена"}),n.jsx(e.td,{children:"сверху есть, снизу нет; без отступа 16 под текстами, высота 39"})]})]})]}),`
`,n.jsxs(e.p,{children:["Колонка времени: «07:45» IM-16 SB ",n.jsx(e.code,{children:"text/primary"}),", под ней дата или длительность стоянки IM-14 R ",n.jsx(e.code,{children:"text/secondary"}),". Колонка станции: название IM-16 M, ниже вокзал IM-14 R (необязательно). Просто время «08:15 — 08:17» собирается из ",n.jsx(e.code,{children:"time"})," и ",n.jsx(e.code,{children:"timeTo"}),"."]}),`
`,n.jsx(e.h2,{id:"кейсы",children:"Кейсы"}),`
`,n.jsx(e.p,{children:"Где в дизайне: DS route_stop 2097:2163 (страница «ЖД» 2096:8, секция «Элементы карточек» 2111:3414). Маршрут поезда описан в docs/zhd/05 на экране «Результаты» (лист «Маршрут поезда»)."}),`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Q-13."})," Лист «Маршрут поезда» есть только на «Результатах». В docs/zhd/14 его на «Мой заказ» нет, поэтому кейс назван «Результаты, маршрут поезда», а не «Мой заказ, маршрут». Нужно подтвердить, остаётся ли лист на «Мой заказ» (вопрос к владельцу документа)."]}),`
`,n.jsx(d,{of:a}),`
`,n.jsx(e.h2,{id:"анимации",children:"Анимации"}),`
`,n.jsx(e.p,{children:"Нет: строка статична, нажимать в ней нечего."}),`
`,n.jsx(e.h2,{id:"props",children:"Props"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Prop"}),n.jsx(e.th,{children:"Figma"}),n.jsx(e.th,{children:"Что делает"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"type"})}),n.jsx(e.td,{children:"Type"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"departure"}),", ",n.jsx(e.code,{children:"stop"}),", ",n.jsx(e.code,{children:"arrival"})]})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:[n.jsx(e.code,{children:"time"}),", ",n.jsx(e.code,{children:"timeTo"})]}),n.jsx(e.td,{children:"время"}),n.jsx(e.td,{children:"«07:45» или «08:15 — 08:17»"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"caption"})}),n.jsx(e.td,{children:"дата / длительность"}),n.jsx(e.td,{children:"вторая строка под временем"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"station"})}),n.jsx(e.td,{children:"Станция"}),n.jsx(e.td,{children:"название"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"stationRef"})}),n.jsx(e.td,{children:"Вокзал"}),n.jsx(e.td,{children:"вторая строка под станцией; пустое значение скрывает строку"})]})]})]}),`
`,n.jsx(e.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Что"}),n.jsx(e.th,{children:"В Figma"}),n.jsx(e.th,{children:"В коде"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Прибытие"}),n.jsx(e.td,{children:"1334:38174, 361 × 39: нет нижней линии и нижних отступов 16"}),n.jsx(e.td,{children:"так же: высота 39, без нижней линии. Кейс заказа заканчивается строкой Прибытие (12:16, «Балыкчы-пляж» из карточки поезда 1488:188363; в маршрутном листе файла строка не нарисована)"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Высота строк"}),n.jsx(e.td,{children:"55 / 39 (целые)"}),n.jsxs(e.td,{children:["line-height округлён до пикселя (",n.jsx(e.code,{children:"round(1.2em, 1px)"}),": 19.2 → 19, 16.1 → 16), размер текста масштабируется"]})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:["Контраст ",n.jsx(e.code,{children:"text/secondary"})," на белом (подписи под временем и станцией)"]}),n.jsx(e.td,{children:"#6b6d73"}),n.jsx(e.td,{children:"не менялся, вопрос к дизайну"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Ширина колонки времени"}),n.jsx(e.td,{children:"120 фиксировано"}),n.jsx(e.td,{children:"120, токена нет"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Точка 10, линия 2, верхний отрезок 5"}),n.jsx(e.td,{children:"размеры без токенов"}),n.jsxs(e.td,{children:["частные переменные ",n.jsx(e.code,{children:"--_dot"}),", ",n.jsx(e.code,{children:"--_line"}),", ",n.jsx(e.code,{children:"--_up"})]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Время"}),n.jsx(e.td,{children:"IM-16 SB"}),n.jsx(e.td,{children:"то же, цифры табличные, чтобы время не «прыгало»"})]})]})]}),`
`,n.jsx(x,{css:p}),`
`,n.jsx(e.h2,{id:"доступность",children:"Доступность"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Строка — ",n.jsx(e.code,{children:'role="group"'})," с именем «Остановка: Кант»; линия и точка скрыты от скринридера."]}),`
`,n.jsx(e.li,{children:"Время и станция остаются обычным текстом."}),`
`]})]})}function C(t={}){const{wrapper:e}={...s(),...t.components};return e?n.jsx(e,{...t,children:n.jsx(i,{...t})}):i(t)}export{C as default};
