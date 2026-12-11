import{j as e}from"./iframe-YIJmw91d.js";import{u as t,M as a,C as r,a as l}from"./blocks-C3vuk6uI.js";import{S as c,P as i,V as h,C as o,a as x}from"./TrainSearchHeader.stories-DBimfRyd.js";import{a as j}from"./Status-s_sBFZJ_.js";import{U as p}from"./DocTables-Ca34jma5.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./Caption-C2s5GTuV.js";import"./figma-BZstJmpc.js";import"./zhd-search-BSuTvVeo.js";import"./date-DV2FWRgl.js";import"./zhd-classes-C0ykCtvn.js";import"./cx-2dOUpm6k.js";import"./Appbar-2Cy9yw1r.js";import"./IconButton-Bn4FD9AA.js";import"./Pressable-ClRyiCul.js";import"./usePress-D7v9pq5_.js";import"./SearchSummary-D-KMwtSL.js";import"./mtravel-mark-DacIUcNu.js";import"./Svg-D60_yklm.js";import"./arrows-DXedNShu.js";import"./TrainClassTile-BsudmkM-.js";import"./TrainCoach-Cn3oDyV9.js";import"./tokens-DZspXd9J.js";const m=`/*
 * TrainSearchHeader (Figma «Шапка · результаты» 2097:2770). The bar is the DS Appbar (filter-search); this file only lays out the
 * class row under it and paints the gradient of Фон=Градиент (Figma, raw radial gradient, no token).
 * Row (Классы=Вкл): padding 0 16 16 (spacing/lg), gap 8 (spacing/sm). On the white header the row starts 4 px lower (spacing/xs).
 */
.root {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;
}

/* Фон = Градиент: the gradient sits behind the Appbar cover */
.root[data-background='gradient'] {
  --_gradient: radial-gradient(120% 140% at 0% 0%, rgb(39 135 251) 0%, rgb(80 109 242) 50%, rgb(121 82 233) 100%); /* no token: Figma 2097:2770 raw gradient */
  background: var(--_gradient);
}

/* Фон = Белый: the solid bar carries the colour (nav/bg/default) */
.root[data-background='white'] {
  background: var(--nav-bg-default);
}

/* ---------- class row (Классы = Вкл) ---------- */
.classes {
  display: flex;
  flex: none;
  gap: var(--spacing-sm);
  box-sizing: border-box;
  max-width: 100%;
  padding: 0 var(--spacing-lg) var(--spacing-lg);
  /* the row scrolls sideways: its tiles do not add to the bar's intrinsic width (a 360 screen keeps the bar at its width) */
  contain: inline-size;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
.classes::-webkit-scrollbar {
  display: none;
}
.classes > * {
  flex: none;
}
.root[data-background='white'] .classes {
  padding-top: var(--spacing-xs);
}

/* ---------- nav buttons (Назад, Сортировка): a 44 × 44 hit area for both sizes (36 and 40); the visible button is unchanged.
   The Appbar caps a 36 button's hit area at 40 px wide (two of them side by side in the filter types); here the two buttons
   are at the ends of the bar, so the 44 px area is safe. The selector is one step more specific than Appbar's rule. */
.root .navButton.navButton[data-size]::before {
  width: 44px;
  height: 44px;
}

/* ---------- summary pill (the centre of the bar). The pill's text is nowrap (285 px for a full route), and its min-content would
   widen the whole bar past a 360 screen. Containment on this wrapper only: the centre takes the width the side zones leave
   and the pill ellipsises inside it. The side zones keep their size. The bar itself has no containment. */
.summary {
  min-width: 0;
  max-width: 100%;
  contain: inline-size;
}
.summary > * {
  max-width: 100%;
  min-width: 0;
}
`;function d(s){const n={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(a,{of:c}),`
`,e.jsx(n.h1,{id:"trainsearchheader",children:"TrainSearchHeader"}),`
`,e.jsxs(n.p,{children:["Шапка результатов поиска ЖД: навбар (DS Appbar, тип «Фильтр-поиск») с кнопкой «Назад», плашкой поиска «Бишкек — Балыкчы» и кнопкой «Сортировка» ⇅. Под навбаром, если классы показаны, ряд плиток классов (",e.jsx(n.code,{children:"TrainClassTile"}),"). Компонент только собирает готовые части, сам навбар не переписан."]}),`
`,e.jsx(j,{value:"new",since:"9 дек 2026",children:"Новый компонент ЖД, в «Выходные» ещё не используется."}),`
`,e.jsxs(n.p,{children:["Figma: ",e.jsx(n.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-2770",rel:"nofollow",children:"«Шапка · результаты» 2097:2770"})," (Классы Выкл | Вкл × Фон Градиент | Белый). В «Изменить поиск» экземпляр 2382:9912 (ЖД)."]}),`
`,e.jsx(r,{of:i}),`
`,e.jsx(l,{of:i}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Где в дизайне."})," DS, раздел «ЖД» 2096:8, «Поиск и результаты» 2111:3413, шапка 2097:2770. ЖД: «Результаты поиска» (итерация 1: Классы выкл, итерация 2: Классы вкл), «Изменить поиск» 2382:9912."]}),`
`,e.jsx(n.h2,{id:"использование",children:"Использование"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { TrainSearchHeader } from '@mtravel/ui';

// Итерация 1: без плиток
<TrainSearchHeader route="Бишкек — Балыкчы" from={new Date(2026, 5, 20)} passengers={2} onBack={back} onSort={sort} onOpenSearch={search} />

// Итерация 2: курортный поезд, плитки классов как фильтр
<TrainSearchHeader
  route="Бишкек — Балыкчы"
  from={new Date(2026, 5, 20)}
  to={new Date(2026, 5, 25)}
  passengers={2}
  classes={[{ id: 'standard', title: 'Стандарт', seats: '214 мест' }, { id: 'vip-coupe', title: 'VIP-купе', soldOut: true }]}
  selectedClasses={ids}
  onSelectedClassesChange={setIds}
/>
`})}),`
`,e.jsxs(n.p,{children:["Подзаголовок собирается из дат и числа пассажиров: «20 июн · 2 пассажира», для периода и поездки туда и обратно «20 — 25 июн · 2 пассажира». День недели в шапке не пишем. Фон ",e.jsx(n.code,{children:"white"})," — запасной вариант на белом навбаре."]}),`
`,e.jsx(n.h2,{id:"состояния",children:"Состояния"}),`
`,e.jsx(r,{of:h}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Figma"}),e.jsx(n.th,{children:"Проп"}),e.jsx(n.th,{children:"Что меняется"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Фон=Градиент"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:'background="gradient"'})," (по умолчанию)"]}),e.jsxs(n.td,{children:["Навбар ",e.jsx(n.code,{children:"cover"})," (стеклянные кнопки, белый текст), градиент за ним"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Фон=Белый"}),e.jsx(n.td,{children:e.jsx(n.code,{children:'background="white"'})}),e.jsxs(n.td,{children:["Навбар ",e.jsx(n.code,{children:"solid"}),", фон ",e.jsx(n.code,{children:"nav/bg/default"}),", плитки белые"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Классы=Выкл"}),e.jsxs(n.td,{children:["без ",e.jsx(n.code,{children:"classes"})]}),e.jsx(n.td,{children:"Только навбар, 118 px со статусбаром (Figma 134, см. ниже)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Классы=Вкл"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"classes"})," (массив)"]}),e.jsx(n.td,{children:"Ряд плиток под навбаром, отступ 16 снизу (на белом 4 сверху). Figma 202 / 206"})]})]})]}),`
`,e.jsxs(n.p,{children:["Плитки в ряду: ",e.jsx(n.code,{children:'mode="toggle"'}),", каждая ",e.jsx(n.code,{children:"aria-pressed"}),". Мультивыбор, пустой выбор показывает все классы (на стороне экрана). Распроданный класс (",e.jsx(n.code,{children:"soldOut"}),") недоступен."]}),`
`,e.jsx(r,{of:o}),`
`,e.jsx(r,{of:x}),`
`,e.jsx(n.h2,{id:"анимация",children:"Анимация"}),`
`,e.jsx(n.p,{children:"Навбар и плитки двигаются своими компонентами (DS Appbar, TrainClassTile). Сама шапка без своего движения."}),`
`,e.jsx(n.h2,{id:"доступность",children:"Доступность"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Навбар: «Назад» и «Сортировка» — кнопки с именами; плашка поиска — кнопка с именем «Бишкек — Балыкчы, 20 — 25 июн · 2 пассажира. Изменить поиск»."}),`
`,e.jsxs(n.li,{children:["Ряд классов — ",e.jsx(n.code,{children:'role="group"'})," с именем «Классы вагонов», плитки — кнопки с ",e.jsx(n.code,{children:"aria-pressed"}),"."]}),`
`,e.jsx(n.li,{children:"Касание: кнопки навбара 36 px с зоной 44 px; плитки 52 px высотой."}),`
`]}),`
`,e.jsx(n.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,e.jsx(n.p,{children:"Замер 2026-12-10, Storybook без статусбара (safe-top = 0). Статусбар 54 px добавляется на устройстве, в Figma он входит в высоту."}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Что"}),e.jsx(n.th,{children:"В Figma (сейчас)"}),e.jsx(n.th,{children:"В компоненте"}),e.jsx(n.th,{children:"Комментарий"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Высота Классы=Выкл"}),e.jsx(n.td,{children:"134 = статусбар 54 + навбар 80 (pt 12, ряд 52, pb 16)"}),e.jsx(n.td,{children:"118 = статусбар 54 + DS Appbar 64"}),e.jsxs(n.td,{children:[e.jsx(n.strong,{children:"Открыто:"})," навбар DS 64 против 80 в Figma. Меняется в Appbar, не в шапке"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Высота Классы=Вкл"}),e.jsx(n.td,{children:"202 (градиент), 206 (белый)"}),e.jsx(n.td,{children:"186 (градиент), 190 (белый)"}),e.jsx(n.td,{children:"Разница 16 px та же, что у навбара. Docs 05 (186) отстают от Figma"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Значок в плашке"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"mtravel-icon"})," (2097:2806), знак Mtravel, а не поезд"]}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"MtravelMark"})," 24 (тот же знак, что в DS)"]}),e.jsxs(n.td,{children:["Заменено по просьбе. Поездной значок ",e.jsx(n.code,{children:"TrainIcon"})," больше не используется в шапке"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Кнопки навбара"}),e.jsx(n.td,{children:"36 (Выкл), 40 (Вкл), значки 24"}),e.jsxs(n.td,{children:["36 / 40 по ",e.jsx(n.code,{children:"classes"}),", значки 24"]}),e.jsx(n.td,{children:"Совпадает"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Подзаголовок"}),e.jsx(n.td,{children:"«сб, 20 июн · 2 пассажира» (белый), «20 — 25 июн · 2 пассажира» (градиент)"}),e.jsx(n.td,{children:"«20 июн · 2 пассажира» для одного дня, «20 — 25 июн · 2 пассажира» для периода"}),e.jsxs(n.td,{children:["Figma расходится по дню недели между фонами. Docs 05: день недели не пишем. ",e.jsx(n.strong,{children:"Вопрос дизайну"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Тире диапазона"}),e.jsx(n.td,{children:"«20 — 25 июн»"}),e.jsxs(n.td,{children:["Длинное тире из ",e.jsx(n.code,{children:"formatDateRange"})]}),e.jsx(n.td,{children:"Политика: длинное тире с пробелами"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Плитки классов"}),e.jsx(n.td,{children:"128 × 52, радиус 12, текст 60 px, картинка 40 × 36"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"TrainClassTile"})," 124 × 72 (другая карточка)"]}),e.jsxs(n.td,{children:[e.jsx(n.strong,{children:"Открыто:"})," размер и вид плитки меняет ",e.jsx(n.code,{children:"TrainClassTile"}),", в этой задаче его не трогал. Плитки в шапке сейчас не совпадают с Figma"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Классы=Выкл"}),e.jsx(n.td,{children:"Ряда нет, в описании «только Стандарт»"}),e.jsx(n.td,{children:"Ряда нет"}),e.jsx(n.td,{children:"Описание Figma расходится с самой вариацией"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Мультивыбор"}),e.jsx(n.td,{children:"Описание: можно выбрать несколько"}),e.jsxs(n.td,{children:["Мультивыбор (",e.jsx(n.code,{children:"toggle"}),")"]}),e.jsx(n.td,{children:"Совпадает с описанием"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Текст распродажи"}),e.jsx(n.td,{children:"«Нет мест» (Figma)"}),e.jsxs(n.td,{children:["«Мест нет» по умолчанию (docs 05, ",e.jsx(n.code,{children:"TrainClassTile"}),")"]}),e.jsxs(n.td,{children:[e.jsx(n.strong,{children:"Вопрос:"})," Figma и docs расходятся в тексте"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Градиент"}),e.jsx(n.td,{children:"Сырой радиальный градиент, геометрия зависит от высоты (134 / 202)"}),e.jsx(n.td,{children:"Один радиальный градиент с теми же стопами"}),e.jsx(n.td,{children:"Токена нет. Геометрию не переносил"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Отступ белого Вкл"}),e.jsx(n.td,{children:"4 над рядом"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"spacing/xs"})," над рядом"]}),e.jsx(n.td,{children:"Совпадает"})]})]})]}),`
`,e.jsx(p,{css:m})]})}function U(s={}){const{wrapper:n}={...t(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(d,{...s})}):d(s)}export{U as default};
