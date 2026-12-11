import{j as n}from"./iframe-YIJmw91d.js";import{u as i,M as c,C as d,a as o}from"./blocks-C3vuk6uI.js";import{T as l,P as s,S as a,C as h}from"./TrainOrderCard.stories-CzLTZ4ca.js";import{M as x,U as j}from"./DocTables-Ca34jma5.js";import{a as p}from"./Status-s_sBFZJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./cx-2dOUpm6k.js";import"./Pressable-ClRyiCul.js";import"./usePress-D7v9pq5_.js";import"./date-DV2FWRgl.js";import"./Caption-C2s5GTuV.js";import"./zhd-orders-CXSRyZqZ.js";import"./tokens-DZspXd9J.js";const u=`/*
 * TrainOrderCard (Figma train_order_card 1335:40707). Fluid width, height 116 = 12 + 92 + 12.
 * Padding 12 / 16 / 12 / 12, gap 12 (spacing/md, lg), photo 92 radius 12, plate padding 4 / 8 radius 4.
 */
.card {
  position: relative; /* anchors the visually hidden separators */
  --_radius: 20px; /* no token: Figma 20 (radius/lg = 16, radius/xl = 24), decision pending */
  --_press-in: calc(var(--train-order-card-motion-press-in-duration) * var(--motion-scale));
  --_press-out: calc(var(--train-order-card-motion-press-out-duration) * var(--motion-scale));

  display: flex;
  align-items: stretch;
  gap: var(--spacing-md);
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: 116px; /* no token: Figma 116 = photo 92 + 2 × 12 */
  padding: var(--spacing-md) var(--spacing-lg) var(--spacing-md) var(--spacing-md);
  border: 0;
  border-radius: var(--_radius);
  background: var(--color-bg-surface);
  color: var(--control-text-default);
  font-family: inherit;
  text-align: left;
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  transition:
    transform var(--_press-out) var(--train-order-card-motion-press-easing),
    opacity var(--_press-out) var(--train-order-card-motion-press-easing);
}
button.card,
a.card {
  cursor: pointer;
}
.card:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}
.card[data-pressed] {
  transform: scale(var(--train-order-card-motion-press-scale));
  transition-duration: var(--_press-in);
}

.photo {
  position: relative;
  flex: none;
  width: 92px; /* no token: Figma 92 */
  height: 92px;
  border-radius: var(--radius-md);
  background: var(--color-bg-sunken-muted);
  overflow: hidden;
}
.img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.column {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
}
.texts {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  min-width: 0;
}
.title {
  font: var(--font-im-14-s);
  line-height: round(1.15em, 1px); /* whole pixels like Figma (16.1 → 16), still scales with the font size */
  letter-spacing: var(--tracking-im-14-s);
  color: var(--control-text-default);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.meta {
  font: var(--font-im-12-r);
  line-height: round(1.15em, 1px); /* 13.8 → 14 */
  letter-spacing: var(--tracking-im-12-r);
  color: var(--color-text-tertiary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-sm);
  min-width: 0;
}
.price {
  flex: none;
  font: var(--font-im-18-b);
  line-height: round(1.2em, 1px); /* 21.6 → 22 */
  letter-spacing: var(--tracking-im-18-b);
  color: var(--control-text-default);
  white-space: nowrap;
}
.plate {
  flex: 0 1 auto;
  min-width: 0; /* a long status shrinks and gets an ellipsis instead of leaving the card at 320 px */
  overflow: hidden;
  text-overflow: ellipsis;
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-xs);
  font: var(--font-im-12-m);
  line-height: round(1.15em, 1px);
  letter-spacing: var(--tracking-im-12-m);
  white-space: nowrap;
}
.plate[data-status='warning'] {
  background: var(--color-bg-warning-subtle);
  color: var(--control-text-warning);
}
.plate[data-status='success'] {
  background: var(--color-bg-success-subtle);
  color: var(--control-text-success);
}
/* Возвращён: light red (docs/zhd/13) */
.plate[data-status='refunded'] {
  background: var(--color-bg-error-subtle);
  color: var(--control-text-error);
}
/* Отменён: red (docs/zhd/13), white text on the solid red */
.plate[data-status='error'] {
  background: var(--color-bg-error);
  color: var(--control-text-inverse);
}
.plate[data-status='default'] {
  background: var(--color-bg-sunken-subtle);
  color: var(--color-text-secondary);
}

/* reduced motion: no squeeze, the card fades a little instead */
@media (prefers-reduced-motion: reduce) {
  :global(:root:not([data-motion='normal'])) .card[data-pressed] {
    transform: none;
    opacity: var(--train-order-card-motion-press-reduced-opacity);
  }
}
:global(:root[data-motion='reduce']) .card[data-pressed] {
  transform: none;
  opacity: var(--train-order-card-motion-press-reduced-opacity);
}

/* visually hidden text read by screen readers: commas between the lines, «сом» for the sum */
.sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
`;function t(r){const e={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...r.components};return n.jsxs(n.Fragment,{children:[n.jsx(c,{of:l}),`
`,n.jsx(e.h1,{id:"trainordercard",children:"TrainOrderCard"}),`
`,n.jsx(p,{value:"new",since:"9 дек 2026",children:"Карточка заказа в списке «Мои заказы» (docs/zhd/13): маршрут, дата и время, пассажиры, сумма и плашка статуса. Новые статусы «Возвращён» и «Поездка завершена», строка пассажиров отдельно от даты, сумма 223 ⃀. Не в проде."}),`
`,n.jsx(e.p,{children:"Карточка заказа ЖД в списке «Мои заказы»: фото 92 px, маршрут, дата и время, пассажиры, сумма и цветная плашка статуса. Статус читается по цвету плашки, отдельных инфоблоков под карточкой нет. Поезд и класс в списке не показываем: это экран «Мой заказ»."}),`
`,n.jsx(d,{of:s}),`
`,n.jsx(o,{of:s}),`
`,n.jsx(e.h2,{id:"использование",children:"Использование"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`import { TrainOrderCard } from '@mtravel/ui';

<TrainOrderCard
  title="Бишкек — Балыкчы"
  dateTime="сб, 20 июн, 07:45"
  passengers="2 пассажира"
  price="223 ⃀"
  image={photo}
  status="warning"            // Ожидает оплаты
  onOpen={() => openOrder(id)}
/>
`})}),`
`,n.jsxs(e.p,{children:["Карточка тянется на ширину колонки (на экране 393 с полями 16 это 361), высота 116 px. Без ",n.jsx(e.code,{children:"onOpen"})," и ",n.jsx(e.code,{children:"href"})," она статична. Для ссылки передайте ",n.jsx(e.code,{children:"href"}),"."]}),`
`,n.jsx(e.h2,{id:"состояния",children:"Состояния"}),`
`,n.jsx(d,{of:a}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Статус (docs/zhd/13)"}),n.jsx(e.th,{children:n.jsx(e.code,{children:"status"})}),n.jsx(e.th,{children:"Плашка"}),n.jsx(e.th,{children:"Текст по умолчанию"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Ожидает оплаты"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"warning"})}),n.jsxs(e.td,{children:["оранжевая: ",n.jsx(e.code,{children:"bg/warning-subtle"}),", ",n.jsx(e.code,{children:"control/text/warning"})]}),n.jsx(e.td,{children:"Ожидает оплаты"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Куплено"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"success"})}),n.jsxs(e.td,{children:["зелёная: ",n.jsx(e.code,{children:"bg/success-subtle"}),", ",n.jsx(e.code,{children:"control/text/success"})]}),n.jsx(e.td,{children:"Куплено"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Поездка завершена"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"default"})}),n.jsxs(e.td,{children:["серая: ",n.jsx(e.code,{children:"bg/sunken-subtle"}),", ",n.jsx(e.code,{children:"text/secondary"})]}),n.jsx(e.td,{children:"Поездка завершена"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Возвращён"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"refunded"})}),n.jsxs(e.td,{children:["светло-красная: ",n.jsx(e.code,{children:"bg/error-subtle"}),", ",n.jsx(e.code,{children:"control/text/error"})]}),n.jsx(e.td,{children:"Возвращён"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Отменён"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"error"})}),n.jsxs(e.td,{children:["красная: ",n.jsx(e.code,{children:"bg/error"}),", ",n.jsx(e.code,{children:"control/text/inverse"})]}),n.jsx(e.td,{children:"Отменён"})]})]})]}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"statusLabel"})," заменяет текст плашки. ",n.jsx(e.code,{children:"timerSeconds"})," с ",n.jsx(e.code,{children:'status="warning"'})," добавляет «· 14:12» (",n.jsx(e.code,{children:"formatTimer"}),"); список таймер не показывает, он нужен экрану «Мой заказ». ",n.jsx(e.code,{children:"data-status"})," на корне нужен тестам."]}),`
`,n.jsx(e.h2,{id:"анимация",children:"Анимация"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Нажатие:"})," карточка сжимается до 0.98 сразу, как только палец коснулся, возвращается за 240 мс. Это CSS-переход через ",n.jsx(e.code,{children:"transform"}),", поэтому его можно прервать на полпути."]}),`
`,n.jsx(e.li,{children:"Плашка не нажимается, нажимается вся карточка."}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Reduced motion:"})," сжатия нет, карточка бледнеет до ",n.jsx(e.code,{children:"--train-order-card-motion-press-reduced-opacity"})," (0.85), как карточки экскурсий."]}),`
`]}),`
`,n.jsx(x,{prefix:"--train-order-card-"}),`
`,n.jsx(e.h2,{id:"кейсы",children:"Кейсы"}),`
`,n.jsx(e.p,{children:"Где в дизайне: «Мои заказы» (ЖД-файл, страница 1488:213352), карточки list-мастера 1335:40707 и библиотечный набор 1421:23."}),`
`,n.jsx(d,{of:h}),`
`,n.jsx(e.h2,{id:"props",children:"Props"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Prop"}),n.jsx(e.th,{children:"Figma"}),n.jsx(e.th,{children:"Что делает"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"title"})}),n.jsx(e.td,{children:"Маршрут"}),n.jsx(e.td,{children:"«Бишкек — Балыкчы», IM-14 S"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"dateTime"})}),n.jsx(e.td,{children:"Строка 1"}),n.jsxs(e.td,{children:["«сб, 20 июн, 07:45», IM-12 R ",n.jsx(e.code,{children:"text/tertiary"})]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"passengers"})}),n.jsx(e.td,{children:"Строка 2"}),n.jsxs(e.td,{children:["«2 пассажира», IM-12 R ",n.jsx(e.code,{children:"text/tertiary"})]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"price"})}),n.jsx(e.td,{children:"Сумма"}),n.jsx(e.td,{children:"«223 ⃀», IM-18 B"})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:[n.jsx(e.code,{children:"status"}),", ",n.jsx(e.code,{children:"statusLabel"}),", ",n.jsx(e.code,{children:"timerSeconds"})]}),n.jsx(e.td,{children:"Status"}),n.jsx(e.td,{children:"цвет и текст плашки, таймер"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"image"})}),n.jsx(e.td,{children:"Фото"}),n.jsxs(e.td,{children:["URL, 92 × 92, радиус ",n.jsx(e.code,{children:"radius/md"})]})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:[n.jsx(e.code,{children:"onOpen"}),", ",n.jsx(e.code,{children:"href"})]}),n.jsx(e.td,{children:"—"}),n.jsx(e.td,{children:"открывает заказ"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"forcePressed"})}),n.jsx(e.td,{children:"—"}),n.jsx(e.td,{children:"только для документации и снимков"})]})]})]}),`
`,n.jsx(e.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Что"}),n.jsx(e.th,{children:"В Figma"}),n.jsx(e.th,{children:"В коде"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Список статусов"}),n.jsx(e.td,{children:"локально 3, библиотека 6 («Готов к поездке», «Оформляется», «Не оформлен» и др.)"}),n.jsx(e.td,{children:"по docs/zhd/13: пять статусов, «Готов к поездке» не используем"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Цвет «Возвращён»"}),n.jsx(e.td,{children:"в docs/zhd/13 светло-красный, в docs/zhd/14 оранжевый"}),n.jsxs(e.td,{children:["светло-красный (список). ",n.jsx(e.strong,{children:"Вопрос Q-06:"})," какой цвет и какой текст на экране заказа («Билет возвращён»)"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Сумма первой карточки"}),n.jsx(e.td,{children:"мастер «1 200 ⃀», экземпляры «225 ⃀» и «223 ⃀»"}),n.jsx(e.td,{children:"223 ⃀ по docs/zhd/13. Какая сумма настоящая, решает человек"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Строки даты и пассажиров"}),n.jsx(e.td,{children:"одна строка в мастере"}),n.jsx(e.td,{children:"две строки по docs/zhd/13"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Радиус карточки"}),n.jsx(e.td,{children:"20, токена нет"}),n.jsxs(e.td,{children:["приватная переменная ",n.jsx(e.code,{children:"--_radius: 20px"}),", ждёт решения (16 или 24)"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Статус «Отменён»"}),n.jsx(e.td,{children:"не нарисован в списке"}),n.jsxs(e.td,{children:["красный (",n.jsx(e.code,{children:"bg/error"})," solid) по docs/zhd/13"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Контраст плашек статуса"}),n.jsx(e.td,{children:"warning 2.53, success 2.29"}),n.jsx(e.td,{children:"цвета как в Figma, вопрос к дизайну"})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:["Контраст ",n.jsx(e.code,{children:"text/tertiary"})," (дата, пассажиры)"]}),n.jsx(e.td,{children:"3.56 на белом"}),n.jsx(e.td,{children:"не менялся, вопрос к дизайну"})]})]})]}),`
`,n.jsx(j,{css:u}),`
`,n.jsx(e.h2,{id:"доступность",children:"Доступность"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Карточка — настоящая ",n.jsx(e.code,{children:"<button>"})," (или ",n.jsx(e.code,{children:"<a>"}),"). Имя берётся из содержимого, видимый текст целиком входит в имя; между строками стоят скрытые запятые, а вместо знака ⃀ читается «сом»: «Бишкек — Балыкчы, сб, 20 июн, 07:45, 2 пассажира, 223 сом, Ожидает оплаты». Свой ",n.jsx(e.code,{children:"aria-label"})," перекрывает имя."]}),`
`,n.jsx(e.li,{children:"Статус не только цвет: у плашки всегда есть текст."}),`
`,n.jsxs(e.li,{children:["Область нажатия — вся карточка 116 px; фокус с клавиатуры: рамка ",n.jsx(e.code,{children:"border/focus"}),"."]}),`
`,n.jsxs(e.li,{children:["Фото декоративное (",n.jsx(e.code,{children:'alt=""'}),")."]}),`
`]})]})}function S(r={}){const{wrapper:e}={...i(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(t,{...r})}):t(r)}export{S as default};
