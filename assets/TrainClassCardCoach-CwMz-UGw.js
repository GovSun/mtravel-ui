import{j as e}from"./iframe-YIJmw91d.js";import{u as o,M as a,C as r,a as c}from"./blocks-C3vuk6uI.js";import{S as d,P as i,V as l}from"./TrainClassCardCoach.stories-nn8np2ht.js";import{a as h}from"./Status-s_sBFZJ_.js";import{M as x,U as p}from"./DocTables-Ca34jma5.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./Caption-C2s5GTuV.js";import"./figma-BZstJmpc.js";import"./zhd-classes-C0ykCtvn.js";import"./cx-2dOUpm6k.js";import"./Pressable-ClRyiCul.js";import"./usePress-D7v9pq5_.js";import"./Skeleton-F3twSQ-y.js";import"./mergeRefs-QEmuf3n-.js";import"./motion-C-Q-avtg.js";import"./TrainCoach-Cn3oDyV9.js";import"./tokens-DZspXd9J.js";const j=`/*
 * TrainClassCardCoach (Figma train_class_card_coach_right 2024:569).
 * Grey plate 148 × 80: padding 8 / 12 (spacing/sm, spacing/md), header 124 × 36 (title 20 + seats 16), gap 12 to the price (16 high).
 * White plate 160 × 93: padding 12 (spacing/md), header 136 × 38 (title 20 + seats 18), gap 12, price 19.2 high.
 * The car is 81.4 × 46 at right −12.4, bottom 11 (grey) or 12 (white): the plate clips it on the right edge, behind the texts.
 * Sizes, the car box and the frame have no token: component geometry, kept as private vars at the top of .root.
 */
.root {
  --_press-in: calc(var(--train-class-card-coach-motion-press-in-duration) * var(--motion-scale));
  --_press-out: calc(var(--train-class-card-coach-motion-press-out-duration) * var(--motion-scale));
  --_select: calc(var(--train-class-card-coach-motion-select-duration) * var(--motion-scale));
  --_grey-w: 148px; /* no token: Figma 2024:570 grey plate width */
  --_grey-h: 80px; /* no token: Figma 2024:570 grey plate height */
  --_white-w: 160px; /* no token: Figma 2024:666 white plate width */
  --_white-h: 93px; /* no token: Figma 2024:666 white plate height */
  --_coach-w: 81.4px; /* no token: Figma 2024:570 car box width */
  --_coach-h: 46px; /* no token: Figma 2024:570 car box height */
  --_coach-right: -12.4px; /* no token: Figma 2024:570 car box, cut by the plate on the right */
  --_coach-bottom-grey: 11px; /* no token: Figma 2024:570 car box bottom */
  --_coach-bottom-white: 12px; /* no token: Figma 2024:666 car box bottom */
  --_coach-sold: 0.4; /* no token: Figma 2024:569 description, car of a sold out class at 40 % */
  --_stroke: 1.5px; /* no token: Figma 2081:650 selected frame stroke */
  --_title-h: 20px; /* no token: Figma 2024:570 title line */
  --_seats-h-grey: 16px; /* no token: Figma 2024:570 seats line */
  --_seats-h-white: 18px; /* no token: Figma 2024:666 seats line */
  --_price-h-grey: 16px; /* no token: Figma 2024:570 price line */
  --_price-h-white: 19.2px; /* no token: Figma 2024:666 price line (16 × 1.2) */

  /* grey plate (default) */
  --_fill: var(--control-bg-surface);
  --_title: var(--color-text-primary);
  --_seats: var(--color-text-tertiary);
  --_price: var(--color-text-primary);

  position: relative;
  display: flex;
  flex: none;
  flex-direction: column;
  align-items: stretch;
  gap: var(--spacing-md);
  box-sizing: border-box;
  width: var(--_grey-w);
  height: var(--_grey-h);
  margin: 0;
  padding: var(--spacing-sm) var(--spacing-md);
  overflow: hidden;
  border: 0;
  border-radius: var(--radius-md);
  background-color: var(--_fill);
  color: var(--_title);
  font: inherit;
  text-align: left;
  cursor: pointer;
  outline: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  user-select: none;
  -webkit-user-select: none;
  transition:
    background-color var(--_select) var(--train-class-card-coach-motion-select-easing),
    box-shadow var(--_select) var(--train-class-card-coach-motion-select-easing),
    transform var(--_press-out) var(--train-class-card-coach-motion-press-easing),
    opacity var(--_press-out) var(--train-class-card-coach-motion-press-easing);
}
.root:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}
.root[data-pressed] {
  transform: scale(var(--train-class-card-coach-motion-press-scale));
  transition-duration: var(--_select), var(--_select), var(--_press-in), var(--_press-in);
}

/* ---------- Фон = Белый ---------- */
.root[data-plate='white'] {
  --_fill: var(--color-bg-surface);
  --_title: var(--color-text-primary);
  --_seats: var(--color-text-tertiary);
  --_price: var(--color-text-primary);
  width: var(--_white-w);
  height: var(--_white-h);
  padding: var(--spacing-md);
}

/* ---------- State ---------- */
.root[data-state='selected'] {
  box-shadow: inset 0 0 0 var(--_stroke) var(--control-border-accent);
}
.root[data-state='sold-out'] {
  --_title: var(--color-text-disabled);
  --_seats: var(--color-text-disabled);
  --_price: var(--color-text-disabled);
  cursor: default;
}
.root[data-state='sold-out'] .coachBox {
  opacity: var(--_coach-sold);
}

/* ---------- content ---------- */
.coachBox {
  position: absolute;
  right: var(--_coach-right);
  bottom: var(--_coach-bottom-grey);
  z-index: 0;
  width: var(--_coach-w);
  height: var(--_coach-h);
  pointer-events: none;
}
.root[data-plate='white'] .coachBox {
  bottom: var(--_coach-bottom-white);
}
.header,
.price {
  position: relative;
  z-index: 1;
}
.header {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.title {
  display: block;
  height: var(--_title-h);
  font: var(--font-im-12-m);
  letter-spacing: var(--tracking-im-12-m);
  line-height: var(--_title-h);
  color: var(--_title);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.seats {
  display: block;
  height: var(--_seats-h-grey);
  font: var(--font-im-12-r);
  letter-spacing: var(--tracking-im-12-r);
  line-height: var(--_seats-h-grey);
  color: var(--_seats);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.price {
  display: block;
  height: var(--_price-h-grey);
  font: var(--font-im-14-s);
  letter-spacing: var(--tracking-im-14-s);
  line-height: var(--_price-h-grey);
  color: var(--_price);
  white-space: nowrap;
}
/* white plate: the next type size, one line taller */
.root[data-plate='white'] .title {
  font: var(--font-im-14-m);
  letter-spacing: var(--tracking-im-14-m);
}
.root[data-plate='white'] .seats {
  height: var(--_seats-h-white);
  font: var(--font-im-14-r);
  letter-spacing: var(--tracking-im-14-r);
  line-height: var(--_seats-h-white);
}
.root[data-plate='white'] .price {
  height: var(--_price-h-white);
  font: var(--font-im-16-sb);
  letter-spacing: var(--tracking-im-16-sb);
  line-height: var(--_price-h-white);
}

/* ---------- skeleton ---------- */
.skeleton {
  cursor: default;
}
.skeleton .header {
  gap: var(--spacing-xs);
  justify-content: center;
}
.skeleton .price {
  display: flex;
  align-items: center;
}

/* ---------- reduced motion: the press fades instead of shrinking ---------- */
@media (prefers-reduced-motion: reduce) {
  :global(:root:not([data-motion='normal'])) .root[data-pressed] {
    transform: none;
    opacity: var(--train-class-card-coach-motion-press-reduced-opacity);
  }
}
:global(:root[data-motion='reduce']) .root[data-pressed] {
  transform: none;
  opacity: var(--train-class-card-coach-motion-press-reduced-opacity);
}
`;function s(t){const n={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...o(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(a,{of:d}),`
`,e.jsx(n.h1,{id:"trainclasscardcoach",children:"TrainClassCardCoach"}),`
`,e.jsx(n.p,{children:"Плашка класса вагона с картинкой вагона справа, которая обрезается краем плашки. Серая плашка (148 × 80) стоит в результатах поиска, белая (160 × 93) на экране выбора вагона и места. Тексты: класс, число мест и цена."}),`
`,e.jsxs(h,{value:"new",since:"9 дек 2026",children:["Новый компонент ЖД, в «Выходные» ещё не используется. Вагон берётся из ",e.jsx(n.code,{children:"TrainCoach"}),"."]}),`
`,e.jsxs(n.p,{children:["Figma: ",e.jsx(n.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2024-569",rel:"nofollow",children:"train_class_card_coach_right 2024:569"})," (Тип × Фон × State × skeleton, 28 вариантов)."]}),`
`,e.jsx(r,{of:i}),`
`,e.jsx(c,{of:i}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Где в дизайне."})," DS, раздел «ЖД» 2096:8, карточки ЖД 2024:569. ЖД: «Результаты поиска» (серая плашка), «Выбор места» (белая плашка, 2081:561 для рендера Мат)."]}),`
`,e.jsx(n.h2,{id:"использование",children:"Использование"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { TrainClassCardCoach } from '@mtravel/ui';

<TrainClassCardCoach classType="lux" plate="grey" seats="37 мест" price="500 ⃀" onClick={openClass} />
<TrainClassCardCoach classType="standard" plate="white" state="selected" seats="214 мест" price="150 ⃀" onClick={chooseCar} />
<TrainClassCardCoach classType="vip-coupe" plate="grey" state="sold-out" />   {/* «Мест нет» */}
<TrainClassCardCoach classType="vip" skeleton />
`})}),`
`,e.jsxs(n.p,{children:["Тип (",e.jsx(n.code,{children:"classType"}),") задаёт название класса по умолчанию (Стандарт, Люкс, VIP, VIP-купе) и вагон: VIP-купе рисуется вагоном VIP. ",e.jsx(n.code,{children:'render="matte"'})," выбирает рендер Мат. Без ",e.jsx(n.code,{children:"onClick"})," плашка не кнопка."]}),`
`,e.jsx(n.h2,{id:"состояния",children:"Состояния"}),`
`,e.jsx(r,{of:l}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Figma Фон"}),e.jsx(n.th,{children:"Figma State"}),e.jsx(n.th,{children:"Проп"}),e.jsx(n.th,{children:e.jsx(n.code,{children:"data-state"})}),e.jsx(n.th,{children:"Фон"}),e.jsx(n.th,{children:"Текст"}),e.jsx(n.th,{children:"Цена"}),e.jsx(n.th,{children:"Вагон"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Серый 148 × 80"}),e.jsx(n.td,{children:"Default"}),e.jsx(n.td,{children:"—"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"default"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/bg/surface"})}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"color/text/primary"}),", места ",e.jsx(n.code,{children:"color/text/tertiary"})]}),e.jsx(n.td,{children:"IM-14 S"}),e.jsx(n.td,{children:"полностью"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Серый"}),e.jsx(n.td,{children:"Sold out"}),e.jsx(n.td,{children:e.jsx(n.code,{children:'state="sold-out"'})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"sold-out"})}),e.jsx(n.td,{children:"как Default"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"color/text/disabled"})}),e.jsxs(n.td,{children:["IM-14 S, ",e.jsx(n.code,{children:"disabled"})]}),e.jsx(n.td,{children:"40 %"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Белый 160 × 93"}),e.jsx(n.td,{children:"Default"}),e.jsx(n.td,{children:"—"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"default"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"bg/surface"})}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"color/text/primary"}),", места ",e.jsx(n.code,{children:"color/text/tertiary"})]}),e.jsx(n.td,{children:"IM-16 SB"}),e.jsx(n.td,{children:"полностью"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Белый"}),e.jsx(n.td,{children:"Selected"}),e.jsx(n.td,{children:e.jsx(n.code,{children:'state="selected"'})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"selected"})}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"bg/surface"}),", рамка 1.5 px ",e.jsx(n.code,{children:"control/border/accent"})]}),e.jsx(n.td,{children:"как Default"}),e.jsx(n.td,{children:"IM-16 SB"}),e.jsx(n.td,{children:"полностью"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Белый"}),e.jsx(n.td,{children:"Sold out"}),e.jsx(n.td,{children:e.jsx(n.code,{children:'state="sold-out"'})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"sold-out"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"bg/surface"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"color/text/disabled"})}),e.jsxs(n.td,{children:["IM-16 SB, ",e.jsx(n.code,{children:"disabled"})]}),e.jsx(n.td,{children:"40 %"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Серый и Белый"}),e.jsx(n.td,{children:"skeleton"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"skeleton"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"skeleton"})}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"control/bg/surface"})," или ",e.jsx(n.code,{children:"bg/surface"})]}),e.jsx(n.td,{children:"DS Skeleton"}),e.jsx(n.td,{children:"Skeleton"}),e.jsx(n.td,{children:"нет"})]})]})]}),`
`,e.jsx(n.p,{children:"Названия шрифтов: серый — название IM-12 M, места IM-12 R; белый — название IM-14 M, места IM-14 R. Интервалы: 12 между блоком класса и ценой, поля 8 / 12 на сером и 12 на белом."}),`
`,e.jsx(n.h2,{id:"анимация",children:"Анимация"}),`
`,e.jsx(n.p,{children:"Касание (когда плашка кнопка): сжимается до 0,97 за 100 мс, по отпусканию возвращается за 240 мс. Выбор на белой плашке: рамка и заливка меняются за 160 мс. При «Уменьшении движения» вместо сжатия плашка чуть бледнеет."}),`
`,e.jsx(x,{prefix:"--train-class-card-coach-"}),`
`,e.jsx(n.h2,{id:"доступность",children:"Доступность"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Кнопка (",e.jsx(n.code,{children:"onClick"}),") — настоящая ",e.jsx(n.code,{children:"<button>"}),". На белой плашке выбор отражает ",e.jsx(n.code,{children:"aria-pressed"}),"."]}),`
`,e.jsxs(n.li,{children:["«Мест нет» — ",e.jsx(n.code,{children:"disabled"}),", имя читается из текста: «Люкс Мест нет»."]}),`
`,e.jsxs(n.li,{children:["Вагон декоративный (",e.jsx(n.code,{children:'alt=""'}),"): класс называет текст плашки."]}),`
`,e.jsxs(n.li,{children:["Фокус — кольцо ",e.jsx(n.code,{children:"--color-border-focus"}),"."]}),`
`]}),`
`,e.jsx(n.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Что"}),e.jsx(n.th,{children:"В Figma"}),e.jsx(n.th,{children:"В компоненте"}),e.jsx(n.th,{children:"Комментарий"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Позиция вагона у Selected (Мат, 2081:650)"}),e.jsx(n.td,{children:"right −13,9, bottom 10,5"}),e.jsx(n.td,{children:"right −12,4, bottom 12, как в мастере 2024:666"}),e.jsx(n.td,{children:"Расхождение в самом макете. Вопрос дизайну, какое значение верное"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Серый Sold out: фон"}),e.jsx(n.td,{children:"В листе видна прозрачная плашка с рамкой 1 px, в мастере заливка не подтверждена"}),e.jsxs(n.td,{children:["Заливка ",e.jsx(n.code,{children:"control/bg/surface"}),", как Default"]}),e.jsx(n.td,{children:"Вопрос дизайну: рамка или заливка"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Вагон у Sold out"}),e.jsx(n.td,{children:"40 %"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"opacity"})," 0,4"]}),e.jsx(n.td,{children:"Значение из описания Figma"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Текст «Мест нет»"}),e.jsx(n.td,{children:"В описании «Мест нет», в листе «Мест нет»"}),e.jsx(n.td,{children:"«Мест нет»"}),e.jsx(n.td,{children:"Совпадает с docs 05"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Скелетон"}),e.jsx(n.td,{children:"Серый и белый, без вагона"}),e.jsx(n.td,{children:"Полосы DS Skeleton, размеры приблизительные"}),e.jsx(n.td,{children:"Точные размеры полос не записаны в Figma"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Рендер Мат"}),e.jsx(n.td,{children:"Только image-заливки в показе 2081:561, у мастера свойства Рендер нет"}),e.jsxs(n.td,{children:["Проп ",e.jsx(n.code,{children:"render"}),", по умолчанию Глянец"]}),e.jsx(n.td,{children:"Свойство в Figma не добавлено"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Размеры плашки и вагона 148 × 80, 160 × 93, 81,4 × 46"}),e.jsx(n.td,{children:"без токенов"}),e.jsx(n.td,{children:"закреплены в CSS как геометрия"}),e.jsx(n.td,{children:"—"})]})]})]}),`
`,e.jsx(p,{css:j})]})}function V(t={}){const{wrapper:n}={...o(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(s,{...t})}):s(t)}export{V as default};
