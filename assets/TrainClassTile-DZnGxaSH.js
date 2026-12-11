import{j as e}from"./iframe-YIJmw91d.js";import{u as i,M as l,C as r,a as o}from"./blocks-C3vuk6uI.js";import{S as c,P as s,V as a,R as h}from"./TrainClassTile.stories-BL_UYsLz.js";import{a as x}from"./Status-s_sBFZJ_.js";import{M as j,U as p}from"./DocTables-Ca34jma5.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./Caption-C2s5GTuV.js";import"./figma-BZstJmpc.js";import"./zhd-classes-C0ykCtvn.js";import"./TrainClassTile-BsudmkM-.js";import"./cx-2dOUpm6k.js";import"./Pressable-ClRyiCul.js";import"./usePress-D7v9pq5_.js";import"./TrainCoach-Cn3oDyV9.js";import"./tokens-DZspXd9J.js";const m=`/*
 * TrainClassTile (Figma train_class_tile 2097:2733). 128 × 52, padding-left 12 (spacing/md), gap 8 (spacing/sm), radius/md.
 * Text column 60 wide, gap 4 (spacing/xs). The car box is 40 × 36 and its 63.7 × 36 render starts at its left edge; the root
 * clips it on the right, so the car is cut by the tile (no price line). Fills and texts per Фон × State are on the root's
 * custom properties, so every state is one line below.
 * Sizes and the 63.7 px car width have no token: component geometry, kept as private vars at the top of .root.
 */
.root {
  --_press-in: calc(var(--train-class-tile-motion-press-in-duration) * var(--motion-scale));
  --_press-out: calc(var(--train-class-tile-motion-press-out-duration) * var(--motion-scale));
  --_select: calc(var(--train-class-tile-motion-select-duration) * var(--motion-scale));
  --_w: 128px; /* no token: Figma 2097:2734 tile width */
  --_h: 52px; /* no token: Figma 2097:2734 tile height */
  --_car-w: 63.704px; /* no token: Figma 2097:2738 car render width */
  --_car-h: 36px; /* no token: Figma 2097:2738 car render height */
  --_text-w: 60px; /* no token: Figma 2097:2735 text column */
  --_car-box: 40px; /* no token: Figma 2097:2738 car box */

  /* Gradient (default): the dark overlay over the header */
  --_fill: var(--control-bg-overlay-default);
  --_title: var(--control-text-inverse);
  --_seats: var(--control-text-inverse-secondary);

  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  gap: var(--spacing-sm);
  box-sizing: border-box;
  width: var(--_w);
  height: var(--_h);
  margin: 0;
  padding: 0 0 0 var(--spacing-md);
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
    background-color var(--_select) var(--train-class-tile-motion-select-easing),
    transform var(--_press-out) var(--train-class-tile-motion-press-easing),
    opacity var(--_press-out) var(--train-class-tile-motion-press-easing);
}
.root:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}
.root[data-pressed] {
  transform: scale(var(--train-class-tile-motion-press-scale));
  transition-duration: var(--_select), var(--_press-in), var(--_press-in);
}

/* ---------- Фон = Белый ---------- */
.root[data-tone='white'] {
  --_fill: var(--control-bg-default);
  --_title: var(--control-text-default);
  --_seats: var(--control-text-secondary);
}

/* ---------- State ---------- */
/* Selected, gradient: a white tile with dark texts */
.root[data-tone='gradient'][data-state='selected'] {
  --_fill: var(--color-bg-constant-white);
  --_title: var(--control-text-constant);
  --_seats: var(--control-text-tertiary);
}
/* Selected, white: the dark tile (control/bg/selected) with white texts */
.root[data-tone='white'][data-state='selected'] {
  --_fill: var(--control-bg-selected);
  --_title: var(--control-text-selected);
  --_seats: var(--control-text-selected);
}
/* Sold out: the same fill, the seats line dimmed (not pressable) */
.root[data-tone='gradient'][data-state='sold-out'] {
  --_seats: var(--control-text-inverse-disabled);
}
.root[data-tone='white'][data-state='sold-out'] {
  --_seats: var(--control-text-disabled);
}
.root[data-state='sold-out'] {
  cursor: default;
}

/* ---------- content ---------- */
.text {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: var(--spacing-xs);
  width: var(--_text-w);
  min-width: 0;
}
.title {
  display: block;
  font: var(--font-im-12-s);
  letter-spacing: var(--tracking-im-12-s);
  color: var(--_title);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.seats {
  display: block;
  font: var(--font-im-12-r);
  letter-spacing: var(--tracking-im-12-r);
  color: var(--_seats);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.car {
  position: relative;
  flex: none;
  width: var(--_car-box);
  height: var(--_car-h);
}
.coach {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: var(--_car-w);
  height: var(--_car-h);
}

/* ---------- reduced motion: the press fades instead of shrinking ---------- */
@media (prefers-reduced-motion: reduce) {
  :global(:root:not([data-motion='normal'])) .root[data-pressed] {
    transform: none;
    opacity: var(--train-class-tile-motion-press-reduced-opacity);
  }
}
:global(:root[data-motion='reduce']) .root[data-pressed] {
  transform: none;
  opacity: var(--train-class-tile-motion-press-reduced-opacity);
}
`;function d(t){const n={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:c}),`
`,e.jsx(n.h1,{id:"trainclasstile",children:"TrainClassTile"}),`
`,e.jsx(n.p,{children:"Плитка класса в шапке результатов поиска: название класса, число мест и вагон справа, который обрезается краем плитки. Цены в плитке нет. Плитки работают как ряд: в одной шапке можно выбрать один класс или несколько, это задаёт режим."}),`
`,e.jsx(x,{value:"new",since:"9 дек 2026",children:"Новый компонент ЖД для шапки результатов, в «Выходные» не используется."}),`
`,e.jsxs(n.p,{children:["Figma: ",e.jsx(n.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-2733",rel:"nofollow",children:"train_class_tile 2097:2733"})," (Фон Градиент | Белый × Default, Selected, Sold out)."]}),`
`,e.jsx(r,{of:s}),`
`,e.jsx(o,{of:s}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Где в дизайне."})," DS, раздел «ЖД» 2096:8, «Поиск и результаты» 2111:3413, плитка 2097:2733. ЖД: шапка «Результаты поиска» (итерация 2) и «Изменить поиск» 2382:9909, шапка 2382:9912."]}),`
`,e.jsx(n.h2,{id:"использование",children:"Использование"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { TrainClassTile } from '@mtravel/ui';

<div role="radiogroup" aria-label="Класс вагона" style={{ display: 'flex', gap: 8 }}>
  <TrainClassTile title="Стандарт" seats="214 мест" selected={cls === 'standard'} onSelectedChange={() => setCls('standard')} />
  <TrainClassTile title="Люкс" seats="37 мест" selected={cls === 'lux'} onSelectedChange={() => setCls('lux')} />
  <TrainClassTile title="VIP-купе" seats="2 купе" soldOut />   {/* «Мест нет» */}
</div>
`})}),`
`,e.jsxs(n.p,{children:["Фон задаётся проп ",e.jsx(n.code,{children:"tone"}),": ",e.jsx(n.code,{children:"gradient"})," для шапки на градиенте (по умолчанию), ",e.jsx(n.code,{children:"white"})," для белой шапки. Вагон берётся из названия (Стандарт, Люкс, VIP; VIP-купе рисуется вагоном VIP). Другой задаётся ",e.jsx(n.code,{children:"coachClass"}),", рендер ",e.jsx(n.code,{children:'render="matte"'}),"."]}),`
`,e.jsx(n.p,{children:"Два режима работы в ряду:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:'mode="radio"'})," (по умолчанию): ",e.jsx(n.code,{children:'role="radio"'}),", ",e.jsx(n.code,{children:"aria-checked"}),", нажатие выбранной плитки её не снимает. Стрелки и фокус (roving tabindex) держит родительская группа ",e.jsx(n.code,{children:'role="radiogroup"'}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:'mode="toggle"'}),": ",e.jsx(n.code,{children:"aria-pressed"}),", повторное нажатие снимает выбор, можно выбрать несколько классов."]}),`
`]}),`
`,e.jsx(n.h2,{id:"состояния",children:"Состояния"}),`
`,e.jsx(r,{of:a}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Figma Фон"}),e.jsx(n.th,{children:"Figma State"}),e.jsx(n.th,{children:"Проп"}),e.jsx(n.th,{children:e.jsx(n.code,{children:"data-state"})}),e.jsx(n.th,{children:"Заливка"}),e.jsx(n.th,{children:"Название"}),e.jsx(n.th,{children:"Места"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Градиент"}),e.jsx(n.td,{children:"Default"}),e.jsx(n.td,{children:"—"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"default"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/bg/overlay/default"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/text/inverse"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/text/inverse/secondary"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Градиент"}),e.jsx(n.td,{children:"Selected"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"selected"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"selected"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"bg/constant/white"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/text/constant"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/text/tertiary"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Градиент"}),e.jsx(n.td,{children:"Sold out"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"soldOut"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"sold-out"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/bg/overlay/default"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/text/inverse"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/text/inverse/disabled"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Белый"}),e.jsx(n.td,{children:"Default"}),e.jsx(n.td,{children:"—"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"default"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/bg/default"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/text/default"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/text/secondary"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Белый"}),e.jsx(n.td,{children:"Selected"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"selected"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"selected"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/bg/selected"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/text/selected"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/text/selected"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Белый"}),e.jsx(n.td,{children:"Sold out"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"soldOut"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"sold-out"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/bg/default"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/text/default"})}),e.jsx(n.td,{children:e.jsx(n.code,{children:"control/text/disabled"})})]})]})]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"data-tone"})," = ",e.jsx(n.code,{children:"gradient"})," | ",e.jsx(n.code,{children:"white"}),". Sold out: плитка не нажимается (",e.jsx(n.code,{children:"disabled"}),"), по умолчанию в строке мест стоит «Мест нет»."]}),`
`,e.jsx(r,{of:h}),`
`,e.jsx(n.h2,{id:"анимация",children:"Анимация"}),`
`,e.jsx(n.p,{children:"Касание: плитка сжимается до 0,97 за 100 мс, по отпусканию возвращается за 240 мс. Выбор: заливка и цвет текста меняются за 160 мс, прерываемо. При «Уменьшении движения» вместо сжатия плитка чуть бледнеет."}),`
`,e.jsx(j,{prefix:"--train-class-tile-"}),`
`,e.jsx(n.h2,{id:"доступность",children:"Доступность"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Настоящая ",e.jsx(n.code,{children:"<button>"})," с ",e.jsx(n.code,{children:'role="radio"'})," (радио-ряд) или ",e.jsx(n.code,{children:"aria-pressed"})," (переключатели). Имя читается из содержимого: «Стандарт 214 мест»."]}),`
`,e.jsxs(n.li,{children:["Вагон декоративный (",e.jsx(n.code,{children:'alt=""'}),"): класс называет текст плитки."]}),`
`,e.jsxs(n.li,{children:["«Мест нет» — ",e.jsx(n.code,{children:"disabled"}),", ",e.jsx(n.code,{children:"aria-pressed"})," нет."]}),`
`,e.jsxs(n.li,{children:["Размер 128 × 52, зона касания не меньше 44 px по высоте; фокус — кольцо ",e.jsx(n.code,{children:"--color-border-focus"}),"."]}),`
`]}),`
`,e.jsx(n.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Что"}),e.jsx(n.th,{children:"В Figma"}),e.jsx(n.th,{children:"В компоненте"}),e.jsx(n.th,{children:"Комментарий"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Текст «Мест нет» у распроданного класса"}),e.jsx(n.td,{children:"В описании «Нет мест», в слое «214 мест» (серым)"}),e.jsx(n.td,{children:"«Мест нет»"}),e.jsx(n.td,{children:"Документы ЖД (05) победили: «Мест нет»"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Перенос названия у Selected"}),e.jsx(n.td,{children:"«Стандарт» переносится на два слова (колонка 56 px)"}),e.jsx(n.td,{children:"Одна строка, колонка 60 px"}),e.jsx(n.td,{children:"Похоже на ошибку макета, в остальных состояниях название в одну строку"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Выбор в ряду"}),e.jsx(n.td,{children:"Описание: можно выбрать несколько"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:'mode="radio"'})," по умолчанию, в шапке результатов ",e.jsx(n.code,{children:'mode="toggle"'})]}),e.jsx(n.td,{children:"Документы 05: мультивыбор. Вопрос дизайну: один класс или несколько"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Высота плитки"}),e.jsx(n.td,{children:"52 px"}),e.jsx(n.td,{children:"52 px"}),e.jsx(n.td,{children:"В доках ЖД (05) написано «48 px» и «186 px» шапки. Плитка оставлена 52 px по Figma, шапка 186 px по доку"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Белый Selected"}),e.jsx(n.td,{children:"В описании: «как у DS filter-chips»"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"control/bg/selected"})," (тёмная плитка)"]}),e.jsx(n.td,{children:"Так в Figma, проверено по образцу"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Скелетон"}),e.jsx(n.td,{children:"В Figma нет"}),e.jsx(n.td,{children:"Нет"}),e.jsx(n.td,{children:"Скелетон не нарисован"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Вагон у распроданного класса"}),e.jsx(n.td,{children:"Не описано"}),e.jsx(n.td,{children:"Вагон не затемняется"}),e.jsx(n.td,{children:"Вопрос дизайну"})]})]})]}),`
`,e.jsx(p,{css:m})]})}function I(t={}){const{wrapper:n}={...i(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(d,{...t})}):d(t)}export{I as default};
