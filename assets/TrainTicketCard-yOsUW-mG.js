import{j as n}from"./iframe-YIJmw91d.js";import{u as d,M as c,C as i,a as l}from"./blocks-C3vuk6uI.js";import{T as a,P as s,S as o,C as h,a as x,b as j}from"./TrainTicketCard.stories-DfC7wsNx.js";import{U as p}from"./DocTables-Ca34jma5.js";import{a as g}from"./Status-s_sBFZJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./date-DV2FWRgl.js";import"./TrainCoach-Cn3oDyV9.js";import"./cx-2dOUpm6k.js";import"./zhd-cars-BXvvSuDj.js";import"./Svg-D60_yklm.js";import"./Caption-C2s5GTuV.js";import"./zhd-orders-CXSRyZqZ.js";import"./tokens-DZspXd9J.js";const m=`/*
 * TrainTicketCard (Figma train_order_card 2311:10906, library 2442:35882; 361 wide, 212 tall with two lines of places).
 * A static card: no disclosure, no divider. Fill control/bg/surface, radius radius/lg (16, measured on the master).
 * Header: route and date, the CGI coach at the top right (102 × 58, top 8, right 0). Route block: times, stations.
 * «Вагон и места»: the class line and the places line.
 */
.root {
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--control-bg-surface);
  color: var(--control-text-default);
}

/* ------------------------------------------------------------- header: route and date */
.head {
  /* Figma: header pt 8, content pl 16 pr 8 py 8 */
  padding: calc(var(--spacing-sm) * 2) var(--spacing-sm) var(--spacing-sm) var(--spacing-lg);
  min-width: 0;
}
.main {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--spacing-xs);
  height: 48px; /* no token: Figma Center 48 */
  /* the coach sits over the right edge of this block, the route stops short of it */
  padding-right: calc(102px + var(--spacing-sm)); /* no token: coach 102 */
  min-width: 0;
}
.title {
  display: block;
  overflow: hidden;
  font: var(--font-im-18-s);
  letter-spacing: var(--tracking-im-18-s);
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--control-text-default);
}
.subtitle {
  display: block;
  overflow: hidden;
  font: var(--font-im-16-r);
  letter-spacing: var(--tracking-im-16-r);
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--control-text-secondary);
}
/* «Туда» / «Обратно» in the accent colour */
.dir {
  color: var(--control-text-accent);
}

/* ------------------------------------------------------------- route: times and stations */
.route {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  padding: 20px var(--spacing-lg); /* no token: Figma Content py 20; px 16 = spacing/lg */
}
.times {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}
.time {
  flex: none;
  font: var(--font-im-24-b);
  letter-spacing: var(--tracking-im-24-b);
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
/* the travel time between the times: divider, time, divider */
.travel {
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  min-width: 0;
}
.line {
  flex: 1 1 0;
  min-width: 0;
  height: 1px;
  background: var(--divider-border-default);
}
.travelText {
  flex: none;
  font: var(--font-im-14-r);
  letter-spacing: var(--tracking-im-14-r);
  color: var(--color-text-tertiary);
  white-space: nowrap;
}
.stations {
  display: flex;
  justify-content: space-between;
  gap: var(--spacing-sm);
  font: var(--font-im-14-r);
  letter-spacing: var(--tracking-im-14-r);
  color: var(--color-text-primary);
  white-space: nowrap;
}
.stations span:last-child {
  text-align: right;
}

/* ------------------------------------------------------------- coach picture */
.coach {
  position: absolute;
  top: var(--spacing-sm);
  right: 0;
  width: 102px; /* no token: Figma CGI coach 102 × 58 */
  height: 58px; /* no token */
  overflow: hidden;
  pointer-events: none;
}
.coach > * {
  width: 100%;
  height: 100%;
}

/* ------------------------------------------------------------- «Вагон и места» (no disclosure) */
.seatsBlock {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  padding: 0 var(--spacing-lg) var(--spacing-lg);
}
.classLabel {
  font: var(--font-im-16-m);
  letter-spacing: var(--tracking-im-16-m);
  color: var(--control-text-default);
}
.line2 {
  font: var(--font-im-14-r);
  letter-spacing: var(--tracking-im-14-r);
  color: var(--control-text-secondary);
}
/* «Места: 12 [seat] 13 [seat]» */
.seatsRow {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  font: var(--font-im-14-r);
  letter-spacing: var(--tracking-im-14-r);
  color: var(--control-text-secondary);
}
.seatNums {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
}
.seatsCaption {
  white-space: nowrap;
}
.seat {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  white-space: nowrap;
}
.seatIcon {
  flex: none;
  color: var(--color-text-tertiary);
}
`;function t(r){const e={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...d(),...r.components};return n.jsxs(n.Fragment,{children:[n.jsx(c,{of:a}),`
`,n.jsx(e.h1,{id:"trainticketcard",children:"TrainTicketCard"}),`
`,n.jsx(g,{value:"new",since:"10 дек 2026",children:"Блок поезда в заказе: «Мой заказ» и «Билеты куплены». Статичная карточка, без аккордеона: маршрут, время, станции, вагон справа и строки класса и мест. Туда и обратно — две карточки. Не в проде."}),`
`,n.jsx(e.p,{children:"Билет поезда на экранах «Мой заказ» и «Билеты куплены»: направление и дата, маршрут, время отправления и прибытия с длительностью между ними, станции, картинка вагона класса справа и две строки под ними: класс (или вагон) и места. Дизайн: ЖД 2311:10906, библиотечный элемент 2442:35882 (17 экземпляров)."}),`
`,n.jsx(i,{of:s}),`
`,n.jsx(l,{of:s}),`
`,n.jsx(e.h2,{id:"использование",children:"Использование"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`import { TrainTicketCard } from '@mtravel/ui';

// в одну сторону, Стандарт
<TrainTicketCard date="сб, 20 июн" route="Бишкек — Балыкчы" departure="07:45" arrival="12:16" duration={271}
  fromStation="Бишкек-2" toStation="Балыкчы-пляж" classLabel="Стандарт" seatsLine="Свободная посадка" />

// туда и обратно: две карточки
<TrainTicketCard direction="there" date="сб, 20 июн" ... />
<TrainTicketCard direction="back" date="чт, 25 июн" ... />

// Люкс с местами (Итерация 2)
<TrainTicketCard coachClass="lux" classLabel="Вагон 9 · Люкс" seats={['12', '13']} ... />
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"duration"})," в минутах: 271 → «4 ч 31 мин» (",n.jsx(e.code,{children:"formatTravelTime"}),"). Время передаётся строкой «07:45»."]}),`
`,n.jsx(e.h2,{id:"состояния",children:"Состояния"}),`
`,n.jsx(i,{of:o}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Figma"}),n.jsx(e.th,{children:"Props"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"В одну сторону"}),n.jsxs(e.td,{children:["без ",n.jsx(e.code,{children:"direction"}),", ",n.jsx(e.code,{children:"seatsLine"})," = «Свободная посадка»"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Туда / Обратно"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:'direction="there"'})," или ",n.jsx(e.code,{children:'"back"'}),", подпись «Туда · сб, 20 июн», «Туда» синим"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Люкс, VIP с местами"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"coachClass"}),", ",n.jsx(e.code,{children:"classLabel"})," «Вагон 9 · Люкс», ",n.jsx(e.code,{children:"seats"})," = номера мест"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"VIP-купе целиком"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:'coachClass="vip"'}),", ",n.jsx(e.code,{children:"classLabel"})," «Вагон 3 · VIP-купе», ",n.jsx(e.code,{children:"seatsLine"})," «Купе 2 целиком»"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Без картинки"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"hideCoach"})})]})]})]}),`
`,n.jsxs(e.p,{children:["Строка мест: одно место — «Место: 12», два и больше — «Места: 12 13», после каждого номера маленький значок места (Figma «Номера мест»). Без ",n.jsx(e.code,{children:"seats"})," выводится ",n.jsx(e.code,{children:"seatsLine"})," текстом."]}),`
`,n.jsx(e.h2,{id:"состав",children:"Состав"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Заголовок:"})," направление и дата («Туда · сб, 20 июн»), маршрут IM-18 S. Справа от текста оставлено место под вагон."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Время:"})," IM-24 B, между временами линия с длительностью IM-14 R."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Станции:"})," IM-14 R, отправление слева, прибытие справа."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Вагон:"})," ",n.jsx(e.code,{children:"TrainCoach"})," 102 × 58, у правого края, обрезан контейнером."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Класс и места:"})," IM-16 M и IM-14 R, без разделителя и без раскрытия."]}),`
`]}),`
`,n.jsx(e.h2,{id:"анимация",children:"Анимация"}),`
`,n.jsx(e.p,{children:"Нет. Карточка статичная."}),`
`,n.jsx(e.h2,{id:"кейсы",children:"Кейсы"}),`
`,n.jsx(i,{of:h}),`
`,n.jsx(i,{of:x}),`
`,n.jsx(i,{of:j}),`
`,n.jsx(e.h2,{id:"props",children:"Props"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Prop"}),n.jsx(e.th,{children:"Что делает"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"direction"})}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"there"})," / ",n.jsx(e.code,{children:"back"}),", без него в одну сторону"]})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:[n.jsx(e.code,{children:"date"}),", ",n.jsx(e.code,{children:"route"})]}),n.jsx(e.td,{children:"«сб, 20 июн», «Бишкек — Токмок»"})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:[n.jsx(e.code,{children:"departure"}),", ",n.jsx(e.code,{children:"arrival"}),", ",n.jsx(e.code,{children:"duration"})]}),n.jsx(e.td,{children:"время, время, минуты"})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:[n.jsx(e.code,{children:"fromStation"}),", ",n.jsx(e.code,{children:"toStation"})]}),n.jsx(e.td,{children:"станции"})]}),n.jsxs(e.tr,{children:[n.jsxs(e.td,{children:[n.jsx(e.code,{children:"coachClass"}),", ",n.jsx(e.code,{children:"hideCoach"})]}),n.jsx(e.td,{children:"картинка вагона по классу"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"classLabel"})}),n.jsx(e.td,{children:"строка 1: «Стандарт», «Вагон 9 · Люкс»"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"seats"})}),n.jsx(e.td,{children:"номера мест: «Места: 12 13» с значком"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:n.jsx(e.code,{children:"seatsLine"})}),n.jsx(e.td,{children:"строка 2 без номеров: «Свободная посадка», «Купе 2 целиком»"})]})]})]}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"defaultOpen"})," и ",n.jsx(e.code,{children:"carLine"})," убраны вместе с аккордеоном. Строку вагона теперь задаёт ",n.jsx(e.code,{children:"classLabel"}),"."]}),`
`,n.jsx(e.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Что"}),n.jsx(e.th,{children:"В Figma"}),n.jsx(e.th,{children:"В коде"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Раскрытие"}),n.jsx(e.td,{children:"Нет. В мастере 2311:10906 есть слой Accordion, но без шеврона и без состояния; вся карточка видна"}),n.jsx(e.td,{children:"Аккордеона нет"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Фон"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"control/bg/surface"})," (#f5f5f7), радиус 16 (замер мастера)"]}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"--control-bg-surface"}),", ",n.jsx(e.code,{children:"--radius-lg"})]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Радиус"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"radius/lg"})," = 16 (в описании был 20, по замеру 16)"]}),n.jsx(e.td,{children:n.jsx(e.code,{children:"--radius-lg"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Значок места"}),n.jsxs(e.td,{children:["12 px, ",n.jsx(e.code,{children:"#85888B"})," (text/tertiary) у каждого номера"]}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"SeatIcon"})," (currentColor, цвет = ",n.jsx(e.code,{children:"--color-text-tertiary"}),")"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Ширина заголовка"}),n.jsx(e.td,{children:"Центр растянут под вагон, текст может заходить под картинку"}),n.jsx(e.td,{children:"Текст обрезается по многоточию и оставляет место 110 px справа. Видно только при длинном маршруте"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Формат мест"}),n.jsx(e.td,{children:"«Места:» с номерами и значками (Figma), «Места: 12 13» (docs/zhd/10)"}),n.jsxs(e.td,{children:["Figma для вида, docs для текста. ",n.jsx(e.strong,{children:"Вопрос:"})," docs 10 и 16 расходятся (пробел или запятая между номерами, «места 5, 6»). Выбрано «Места: 12 13»"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Вагон в строке 1"}),n.jsx(e.td,{children:"Figma: «Стандарт» или «Вагон 9 · Люкс»"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"classLabel"})," принимает оба"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Вагон"}),n.jsx(e.td,{children:"102 × 58 у правого края, top 8"}),n.jsx(e.td,{children:"Так же"})]})]})]}),`
`,n.jsx(p,{css:m}),`
`,n.jsx(e.h2,{id:"доступность",children:"Доступность"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Карточка — блок с текстом по порядку: направление, дата, маршрут, время, станции, класс, места."}),`
`,n.jsx(e.li,{children:"Значки мест декоративны, номера читаются как текст."}),`
`,n.jsxs(e.li,{children:["Картинка вагона декоративна (",n.jsx(e.code,{children:'alt=""'}),"), класс назван в тексте."]}),`
`]})]})}function O(r={}){const{wrapper:e}={...d(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(t,{...r})}):t(r)}export{O as default};
