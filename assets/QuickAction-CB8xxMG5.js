import{j as n}from"./iframe-YIJmw91d.js";import{u as c,M as t,C as i,a as o}from"./blocks-C3vuk6uI.js";import{Q as l,P as s,S as a,C as h}from"./QuickAction.stories-C1AAP-WZ.js";import{M as x,U as j}from"./DocTables-Ca34jma5.js";import{a as p}from"./Status-s_sBFZJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./cx-2dOUpm6k.js";import"./Pressable-ClRyiCul.js";import"./usePress-D7v9pq5_.js";import"./Caption-C2s5GTuV.js";import"./people-C7XPdD_A.js";import"./Svg-D60_yklm.js";import"./general-C65238YB.js";import"./paths-BjPgyxdS.js";import"./tokens-DZspXd9J.js";const m=`/*
 * QuickAction (Figma quick_action 1391:78694): column, gap 8 (spacing/sm), cell 104 wide, circle 52, glyph 26, label IM-12 S centred.
 */
.root {
  --_cell: 104px; /* Figma 104: a grid cell of the row of actions, no token */
  --_circle: 52px; /* Figma 52, no token */
  --_glyph: 26px; /* Figma 26, no token */
  --_press-in: calc(var(--quick-action-motion-press-in-duration) * var(--motion-scale));
  --_press-out: calc(var(--quick-action-motion-press-out-duration) * var(--motion-scale));

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-sm);
  box-sizing: border-box;
  width: var(--_cell);
  max-width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-text-primary);
  font-family: inherit;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}
.root:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
  border-radius: var(--radius-md);
}

.circle {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--_circle);
  height: var(--_circle);
  border-radius: var(--radius-full);
  background: var(--control-bg-default);
  color: var(--control-icon-secondary);
  transition:
    transform var(--_press-out) var(--quick-action-motion-press-easing),
    background-color var(--_press-out) var(--quick-action-motion-press-easing);
}
.root[data-pressed] .circle {
  background: var(--control-bg-pressed);
  transform: scale(var(--quick-action-motion-press-scale));
  transition-duration: var(--_press-in);
}
.icon {
  display: flex;
  width: var(--_glyph);
  height: var(--_glyph);
}
.icon > svg {
  width: 100%;
  height: 100%;
}
.label {
  min-width: 100%;
  font: var(--font-im-12-s);
  line-height: round(1.15em, 1px); /* 13.8 → 14 like Figma (two lines = 28) */
  letter-spacing: var(--tracking-im-12-s);
  overflow-wrap: anywhere;
  text-wrap: balance;
}

.root[aria-disabled='true'] {
  cursor: default;
}
/* Figma State=Disabled 1444:128456: only the circle and the glyph go pale, the label stays text/primary */
.root[aria-disabled='true'] .circle {
  background: var(--control-bg-disabled);
  color: var(--control-icon-disabled);
}

@media (prefers-reduced-motion: reduce) {
  :global(:root:not([data-motion='normal'])) .root[data-pressed] .circle {
    transform: none;
  }
}
:global(:root[data-motion='reduce']) .root[data-pressed] .circle {
  transform: none;
}
`;function d(r){const e={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c(),...r.components};return n.jsxs(n.Fragment,{children:[n.jsx(t,{of:l}),`
`,n.jsx(e.h1,{id:"quickaction",children:"QuickAction"}),`
`,n.jsx(p,{value:"new",since:"9 дек 2026",children:"Кнопка действия «Чек» и «Мои места» на экране «Мой заказ» (docs/zhd/14). Размеры 52 / 26 сверены с узлом DS 2097:2199. Не в проде."}),`
`,n.jsx(e.p,{children:"Круглая кнопка действия с подписью под ней: «Чек», «Мои места». Круг 52 px, иконка 26 px, ячейка 104 px. Ставится в ряд на экране «Мой заказ» (docs/zhd/14). Дизайн в DS: quick_action 2097:2197."}),`
`,n.jsx(i,{of:s}),`
`,n.jsx(o,{of:s}),`
`,n.jsx(e.h2,{id:"использование",children:"Использование"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`import { QuickAction, ReceiptIcon } from '@mtravel/ui';

<QuickAction icon={<ReceiptIcon />} label="Чек" onPress={saveReceipt} />
`})}),`
`,n.jsxs(e.p,{children:["Иконка любая из DS, которая рисуется ",n.jsx(e.code,{children:"currentColor"}),"; она растягивается до 26 px. Подпись переносится на вторую строку."]}),`
`,n.jsx(e.h2,{id:"состояния",children:"Состояния"}),`
`,n.jsx(i,{of:a}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Figma State"}),n.jsx(e.th,{children:"Круг"}),n.jsx(e.th,{children:"Иконка"}),n.jsx(e.th,{children:"Подпись"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Default"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"control/bg/default"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"control/icon/secondary"})}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"text/primary"}),", IM-12 S"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Нажата (нет в Figma)"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"control/bg/pressed"}),", сжатие до 0.94"]}),n.jsx(e.td,{children:"то же"}),n.jsx(e.td,{children:"то же"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Disabled (1444:128456)"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"control/bg/disabled"})}),n.jsx(e.td,{children:n.jsx(e.code,{children:"control/icon/disabled"})}),n.jsxs(e.td,{children:["остаётся ",n.jsx(e.code,{children:"text/primary"}),", как в Figma"]})]})]})]}),`
`,n.jsx(e.h2,{id:"анимация",children:"Анимация"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Нажатие:"})," круг темнеет и сжимается до 0.94 сразу при касании, возвращается за 240 мс. Подпись стоит на месте."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Reduced motion:"})," сжатия нет, круг всё так же темнеет до ",n.jsx(e.code,{children:"control/bg/pressed"}),"."]}),`
`]}),`
`,n.jsx(x,{prefix:"--quick-action-"}),`
`,n.jsx(e.h2,{id:"кейсы",children:"Кейсы"}),`
`,n.jsxs(e.p,{children:["Где в дизайне: «Мои заказы» (1488:213355), экземпляры 1488:214475…214477, мастер ",n.jsx(e.code,{children:"quick_action"})," 1391:78694."]}),`
`,n.jsx(i,{of:h}),`
`,n.jsx(e.h2,{id:"props",children:"Props"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Prop"}),n.jsx(e.th,{children:"Что делает"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"icon"})}),n.jsx(e.td,{children:"иконка внутри круга"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"label"})}),n.jsx(e.td,{children:"подпись и имя кнопки"})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:[n.jsx(e.code,{children:"onPress"}),", ",n.jsx(e.code,{children:"href"})]}),n.jsxs(e.td,{children:["действие или ссылка (",n.jsx(e.code,{children:"<a>"}),")"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"disabled"})}),n.jsx(e.td,{children:"выключенное состояние"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"forcePressed"})}),n.jsx(e.td,{children:"только для документации и снимков"})]})]})]}),`
`,n.jsx(e.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Что"}),n.jsx(e.th,{children:"В Figma"}),n.jsx(e.th,{children:"В коде"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Pressed"}),n.jsx(e.td,{children:"нет"}),n.jsxs(e.td,{children:["добавлено: ",n.jsx(e.code,{children:"control/bg/pressed"})," и сжатие 0.94"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Disabled: подпись"}),n.jsxs(e.td,{children:["остаётся чёрной (в описании набора ",n.jsx(e.code,{children:"text/disabled"}),", считанная переменная ",n.jsx(e.code,{children:"text/primary"}),")"]}),n.jsx(e.td,{children:"чёрная, как нарисовано; нужен ответ дизайна, какой вариант верен"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Disabled: поведение"}),n.jsx(e.td,{children:"не описано"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"aria-disabled"}),", а не ",n.jsx(e.code,{children:"disabled"}),": кнопка остаётся в порядке табуляции и читается скринридером, клик заблокирован. Ссылка с ",n.jsx(e.code,{children:"href"})," в disabled становится кнопкой"]})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:["Иконка ",n.jsx(e.code,{children:"control/icon/disabled"})," #b1b3b5 на #f5f5f7"]}),n.jsx(e.td,{children:"слабый контраст"}),n.jsx(e.td,{children:"как нарисовано; для выключенного допустимо, вопрос к дизайну"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Иконка «Мои места»"}),n.jsx(e.td,{children:"Dazzle seat 9617:1073"}),n.jsxs(e.td,{children:["в ",n.jsx(e.code,{children:"src/icons"})," его пока нет (SVG не выгружен), в кейсах стоит ",n.jsx(e.code,{children:"UsersIcon"}),": заменить после выгрузки"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Иконка «Чек»"}),n.jsx(e.td,{children:"travel-bold чек в DS"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"ReceiptIcon"})," из ",n.jsx(e.code,{children:"src/icons"})]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Подпись «Скачать чек» (статус «Возвращён», docs/zhd/14)"}),n.jsx(e.td,{children:"текст кнопки в одном кадре"}),n.jsx(e.td,{children:"не выведена: в ряду та же кнопка «Чек», вопрос к дизайну"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Размеры 104, 52, 26"}),n.jsx(e.td,{children:"без токенов"}),n.jsx(e.td,{children:"частные переменные"})]})]})]}),`
`,n.jsx(j,{css:m}),`
`,n.jsx(e.h2,{id:"доступность",children:"Доступность"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Настоящая ",n.jsx(e.code,{children:"<button>"}),", имя — подпись. Disabled: ",n.jsx(e.code,{children:'aria-disabled="true"'}),", фокус остаётся, действие не вызывается. Иконка скрыта от скринридера."]}),`
`,n.jsx(e.li,{children:"Область нажатия — вся ячейка 104 × 74 и больше, больше 44 px."}),`
`,n.jsxs(e.li,{children:["Фокус: рамка ",n.jsx(e.code,{children:"border/focus"}),"."]}),`
`]})]})}function z(r={}){const{wrapper:e}={...c(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(d,{...r})}):d(r)}export{z as default};
