import{j as e}from"./iframe-YIJmw91d.js";import{u as s,M as d,C as r,a as l}from"./blocks-C3vuk6uI.js";import{F as c,P as i,S as a,C as h,a as p,b as x}from"./FieldWhere.stories-tBsZH0Xe.js";import{M as j,U as m}from"./DocTables-Ca34jma5.js";import{a as w}from"./Status-s_sBFZJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./date-DV2FWRgl.js";import"./zhd-home-BMA2nJ7p.js";import"./FieldWhere-B2RPU54D.js";import"./Pressable-ClRyiCul.js";import"./usePress-D7v9pq5_.js";import"./cx-2dOUpm6k.js";import"./motion-C-Q-avtg.js";import"./mergeRefs-QEmuf3n-.js";import"./Select-Y-iAjW6a.js";import"./SlotIcon-DMksY9_j.js";import"./general-C65238YB.js";import"./Svg-D60_yklm.js";import"./paths-BjPgyxdS.js";import"./LeadingIcon-BVumwjVs.js";import"./Skeleton-F3twSQ-y.js";import"./arrows-DXedNShu.js";import"./Divider-BxLpl8ri.js";import"./Appbar-2Cy9yw1r.js";import"./IconButton-Bn4FD9AA.js";import"./SearchSummary-D-KMwtSL.js";import"./mtravel-mark-DacIUcNu.js";import"./SectionTitle-BDyHwyxS.js";import"./PillButton-BdlBb2xv.js";import"./HistoryCard-Dypedy_7.js";import"./time-GGLynzOF.js";import"./FloatingContainer-1ptVLCCO.js";import"./useKeyboardInset-D1-bWhiI.js";import"./Button-Bl1F7_F8.js";import"./Spinner-CaPGPlnp.js";import"./tokens-DZspXd9J.js";const u=`/*
 * FieldWhere, Figma field_where 2097:2098 (DS, six states: Filled, Empty, Click, From only, To only, Disabled): a grey card
 * with no padding, two Select rows of 56 (the row content is the Select box of 52 at the top of the row, 4 below it),
 * a divider 1 between them and the round swap button (36) pinned to the right on the divider. 56 + 1 + 56 = 113.
 * The rows are the DS Select, variant="plain" (no fill of its own: the card is the fill).
 */
.card {
  --_swap: 36px; /* the swap button, Figma button_counter 2097:2103 */
  --_radius: 20px; /* no token: Figma 2097:2098 radius 20 (radius/lg 16, radius/xl 24) */
  --select-group-radius: var(--_radius); /* the pressed fill of the top and bottom row follows the card's outer corners */
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: clip; /* Figma Click 2133:8448: clip content, the pressed row is cut by the card's corners */
  border-radius: var(--_radius);
  background-color: var(--control-bg-default);
}

/* a row is 56 high and the press fills all of it (Figma Click: control/bg/pressed on the whole Select 56); its content
   (caption and value, or the placeholder) stays centred in the top 52, as in the Figma Container 52 */
.card :global([data-kind='select'] > button) {
  box-sizing: border-box;
  height: 56px; /* no token: Figma Select row 2097:2100 is 56 */
  padding-bottom: var(--spacing-xs); /* 56 − 52: the Figma Container 52 sits at the top of the row */
}

/* the value line keeps room for the swap button: long names end with … before it */
.card :global([data-kind='select'] > button > span:first-of-type > span:last-child) {
  padding-right: var(--_swap);
}

/* ---------- swap: each row rolls to its new text inside itself (see FieldWhere.tsx) ---------- */
/* while a row rolls, its real text is hidden by the script and copies move in a slot: the value line when only the
   value changes, the whole row when the row turns empty or filled; the slot clips them, so a text never crosses the
   other row or a caption */
.clip {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 1;
  overflow: hidden;
  pointer-events: none;
}
/* a copy of a row value: the same type and colour, one line, ends with … like the row */
.ghost {
  display: block;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding-right: var(--_swap);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font: var(--font-im-16-m);
  letter-spacing: var(--tracking-im-16-m);
  line-height: 20px; /* the Select value line */
  color: var(--control-text-default);
  will-change: transform, opacity;
}
.ghost[data-placeholder] {
  color: var(--control-text-secondary);
}
/* a copy of a whole row text (caption + value, or the placeholder), placed where the row's text column is */
.block {
  position: absolute;
  display: flex;
  will-change: transform, opacity;
}
/* the copy's value line keeps the room for the swap button, like the row */
.block > span > span:last-child {
  padding-right: var(--_swap);
}

/* ---------- the round swap button: 36, blue, shadow/knob, icon 16 ---------- */
.swap {
  position: absolute;
  top: 39px; /* no token: Figma 2097:2103 y = 56 row + 1 divider − 18, the centre on the divider */
  right: var(--spacing-lg);
  display: grid;
  place-items: center;
  width: var(--_swap);
  height: var(--_swap);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--radius-full);
  background-color: var(--control-bg-accent); /* Figma binds checkbox/bg/selected: same blue, wrong collection */
  box-shadow: var(--shadow-knob);
  color: var(--control-icon-selected);
  cursor: pointer;
  outline: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: transform calc(var(--field-where-motion-press-out-duration) * var(--motion-scale)) var(--field-where-motion-press-easing);
}
/* hit area 44 */
.swap::before {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: var(--radius-full);
}
.swap[data-pressed],
.swap:focus-visible:active:not(:disabled) {
  transform: scale(var(--field-where-motion-press-scale));
  transition-duration: calc(var(--field-where-motion-press-in-duration) * var(--motion-scale));
}
.swap:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}
.swap:disabled {
  background-color: var(--control-bg-disabled);
  box-shadow: none;
  color: var(--control-icon-disabled);
  cursor: default;
}
.swapIcon {
  display: grid;
  transition: transform calc(var(--field-where-motion-swap-duration) * var(--motion-scale)) var(--field-where-motion-swap-turn-easing);
}
.swapIcon > svg {
  display: block;
}

/* reduced motion: no turn and no roll; the values cross-fade in place (the script) */
@media (prefers-reduced-motion: reduce) {
  :global(:root:not([data-motion='normal'])) .swapIcon {
    transition: none;
  }
  :global(:root:not([data-motion='normal'])) .swap[data-pressed],
  :global(:root:not([data-motion='normal'])) .swap:focus-visible:active:not(:disabled) {
    transform: none;
  }
}
:global(:root[data-motion='reduce']) .swapIcon {
  transition: none;
}
:global(:root[data-motion='reduce']) .swap[data-pressed],
:global(:root[data-motion='reduce']) .swap:focus-visible:active:not(:disabled) {
  transform: none;
}
`;function t(o){const n={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s(),...o.components};return e.jsxs(e.Fragment,{children:[e.jsx(d,{of:c}),`
`,e.jsx(n.h1,{id:"fieldwhere",children:"FieldWhere"}),`
`,e.jsx(w,{value:"new",since:"10 дек 2026",children:"Карточка по набору field_where 2097:2098: строки по 56 без внутренних отступов карточки, подсветка нажатия на всю строку до края, пустая строка — название места серым слева, обмен значений прокруткой внутри строк. Прежде пустое поле писало подпись и «Выберите»."}),`
`,e.jsx(n.p,{children:"Пара «Откуда» и «Куда» в форме поиска: одна серая карточка с двумя строками и круглой синей кнопкой между ними, которая меняет места местами."}),`
`,e.jsxs(n.p,{children:["Figma: ",e.jsx(n.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-2098",rel:"nofollow",children:"field_where 2097:2098"})," (DS, страница «ЖД»): шесть состояний — Заполнено, Пусто, Click (нажата строка, ",e.jsx(n.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2133-8448",rel:"nofollow",children:"2133:8448"}),"), Только «Откуда», Только «Куда», Недоступно. Прежний мастер ",e.jsx(n.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=1328-6192",rel:"nofollow",children:"1328:6192"})," остаётся для старых экранов."]}),`
`,e.jsx(n.p,{children:"Название «Куда отправимся?» к карточке не относится: так называется заголовок экрана выбора места, на который карточка ведёт."}),`
`,e.jsx(r,{of:i}),`
`,e.jsx(l,{of:i}),`
`,e.jsx(n.h2,{id:"где-в-дизайне",children:"Где в дизайне"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"DS."})," field_where ",e.jsx(n.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-2098",rel:"nofollow",children:"2097:2098"}),", шесть состояний. Прежний мастер ",e.jsx(n.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=1328-6192",rel:"nofollow",children:"1328:6192"}),", экземпляры в старых экранах."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"ЖД."})," Файл ",e.jsx(n.a,{href:"https://www.figma.com/design/YN4XIpoMGk09u9ylBtDL3o/%D0%96%D0%94-%D0%9F%D0%BE%D0%B5%D0%B7%D0%B4%D0%B0",rel:"nofollow",children:"YN4XIpoMGk09u9ylBtDL3o"}),": «Главная» 704:76920 (поле маршрута 704:76924), «Изменить поиск» 2382:9909."]}),`
`,e.jsx(n.h2,{id:"использование",children:"Использование"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { FieldWhere } from '@mtravel/ui';

<FieldWhere
  from={{ label: 'Откуда', value: origin }}
  to={{ label: 'Куда', value: destination }}
  onFromClick={() => openPicker('from')}
  onToClick={() => openPicker('to')}
  onSwap={() => { setOrigin(destination); setDestination(origin); }}
/>
`})}),`
`,e.jsxs(n.p,{children:["Состояние карточка не принимает: оно следует из значений. Пустое место (",e.jsx(n.code,{children:"value"})," не задан) показывает своё ",e.jsx(n.code,{children:"label"})," серым слева, заполненное — подпись сверху и значение. ",e.jsx(n.code,{children:"placeholder"})," задайте, только если строке нужен другой текст (например, «Город или страна»)."]}),`
`,e.jsxs(n.p,{children:["Карточка не хранит значения: места ваши, поменять их в ",e.jsx(n.code,{children:"onSwap"})," тоже вам. Строка это кнопка, открывающая выбор места (Bottom Sheet или экран с ",e.jsx(n.a,{href:"?path=/docs/components-search--%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D1%8F",children:"Search"}),"). Клавиатуру поле не поднимает. Если место нужно набирать прямо в карточке, это уже ",e.jsx(n.a,{href:"?path=/docs/components-field--%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D1%8F",children:"Field"}),", а не FieldWhere."]}),`
`,e.jsx(n.h2,{id:"из-чего-собрано",children:"Из чего собрано"}),`
`,e.jsxs(n.p,{children:["Строки это ",e.jsx(n.a,{href:"?path=/docs/components-select--%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D1%8F",children:"Select"})," ",e.jsx(n.code,{children:'variant="plain"'}),": подпись IM-12 R над значением заполненной строки, нажатие и фокус как у Select. Строка высотой 56: содержимое стоит по центру верхних 52 (как Container 52 в Figma), под ним 4, а подсветка нажатия занимает всю строку. У пустой строки подписи нет, название стоит слева серым. Линия между ними это ",e.jsx(n.a,{href:"?path=/docs/components-divider--%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D1%8F",children:"Divider"})," ",e.jsx(n.code,{children:'variant="full"'})," с ",e.jsx(n.code,{children:"insetEnd={76}"})," (под кнопку). Круглая кнопка своя: 36 px, ",e.jsx(n.code,{children:"control/bg/accent"}),", ",e.jsx(n.code,{children:"shadow/knob"}),", иконка loop-vertical 16 px."]}),`
`,e.jsx(n.h2,{id:"состояния",children:"Состояния"}),`
`,e.jsx(r,{of:a}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Состояние"}),e.jsx(n.th,{children:"Что видно"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Заполнено"}),e.jsxs(n.td,{children:["подпись ",e.jsx(n.code,{children:"control/text/secondary"}),", значение IM-16 M ",e.jsx(n.code,{children:"control/text/default"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Пусто"}),e.jsxs(n.td,{children:["«Откуда» и «Куда» слева (x 16), серым (",e.jsx(n.code,{children:"control/text/secondary"}),"), без подписи"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Только «Откуда» / «Только «Куда»"}),e.jsx(n.td,{children:"одна строка заполнена, вторая как «Пусто»"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Длинное название"}),e.jsx(n.td,{children:"обрезается многоточием до кнопки"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Click (2133:8448)"}),e.jsxs(n.td,{children:["нажата верхняя строка: фон ",e.jsx(n.code,{children:"control/bg/pressed"})," (#e8e8ed) на всю строку 56 до края карточки, скруглены только верхние углы (20), низ прямой у линии; нажата нижняя строка: наоборот. Двойного края нет: у карточки нет внутреннего отступа"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Недоступно"}),e.jsx(n.td,{children:"всё серое, кнопка неактивна"})]})]})]}),`
`,e.jsxs(n.p,{children:["Карточка: без внутренних отступов, радиус 20, фон ",e.jsx(n.code,{children:"control/bg/default"}),", обрезает содержимое по скруглению. Две строки по 56 и линия 1 дают 113 px."]}),`
`,e.jsx(n.h2,{id:"кейсы",children:"Кейсы"}),`
`,e.jsx(r,{of:h}),`
`,e.jsx(n.p,{children:"Белый блок «Главной» ЖД: пустые «Откуда» и «Куда», «Пассажиры» и кнопка «Найти поезда»."}),`
`,e.jsx(r,{of:p}),`
`,e.jsx(n.p,{children:"«Изменить поиск» ЖД (экран с фото-шапкой): карточка с заполненным маршрутом, даты и пассажиры, «Продолжить поиск» из HistoryCard и кнопка внизу в FloatingContainer. Фото-шапка и заголовок над карточкой собраны в кейсе, в DS их пока нет."}),`
`,e.jsx(n.h3,{id:"нужно-в-ds",children:"Нужно в DS"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Что"}),e.jsx(n.th,{children:"Где сейчас"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Фото-шапка экрана с заголовком «Поезда» и подзаголовком под Appbar"}),e.jsxs(n.td,{children:["кейс «Изменить поиск», ",e.jsx(n.code,{children:"<img>"})," и абсолютное положение, в DS нет"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Белый блок с закруглёнными верхними углами поверх фото"}),e.jsx(n.td,{children:"кейс, отступ −16 и радиус 20 вручную"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Календарь «Когда» / «Обратно» с диапазоном"}),e.jsx(n.td,{children:"Select в кейсе, сам календарь в Calendar пока одиночный"})]})]})]}),`
`,e.jsx(n.h2,{id:"анимация",children:"Анимация"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Обмен."})," В каждой строке старое значение уходит, а новое въезжает со стороны другой строки: верхняя строка едет вверх (новое значение поднимается снизу, от линии с кнопкой), нижняя вниз (новое опускается сверху). Текст движется внутри своей строки и обрезается её краями, поэтому не задевает подписи и другую строку, а два текста никогда не лежат друг на друге полупрозрачными. Как цифры у ",e.jsx(n.a,{href:"?path=/docs/components-counter--%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D1%8F",children:"Counter"}),", только по вертикали строки."]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Обе строки заполнены:"})," едут только значения, на высоту строки значения (20 px). Подписи «Откуда» и «Куда» стоят на месте."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Строка становится пустой или заполненной:"})," едет весь текст строки, подпись вместе со значением или серое название, на высоту строки (56 px). Старый и новый текст не пересекаются."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Строка не меняется"})," (обе пустые): не двигается."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Длительность:"})," новое значение въезжает за 300 мс (",e.jsx(n.code,{children:"--field-where-motion-swap-duration"}),"), старое уходит за 240 мс (",e.jsx(n.code,{children:"--motion-duration-base"}),"), кривая ease-out cubic (",e.jsx(n.code,{children:"--field-where-motion-swap-easing"}),"): текст трогается сразу после тапа и доезжает плавно."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Прозрачность"})," меняется быстрее движения, за 160 мс (",e.jsx(n.code,{children:"--motion-duration-fast"}),"): уходящий текст гаснет до 0 (",e.jsx(n.code,{children:"--field-where-motion-swap-fade"}),"), пока не ушёл и наполовину, приходящий проявляется."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Иконка:"})," полоборота 180° за те же 300 мс, ",e.jsx(n.code,{children:"--field-where-motion-swap-turn-easing"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Нажатие кнопки:"})," сжимается до 0.9 за 100 мс на нажатие, возвращается за 240 мс (",e.jsx(n.code,{children:"--field-where-motion-press-*"}),"). Срабатывает на pointer-down."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Тап в середине обмена:"})," каждый текст разворачивается из того места и той прозрачности, где он сейчас, без скачка. Высота строк и карточки не меняется."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Свойства:"})," только ",e.jsx(n.code,{children:"transform"})," и ",e.jsx(n.code,{children:"opacity"}),", через WAAPI от текущего положения."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Reduced motion"})," (",e.jsx(n.code,{children:"prefers-reduced-motion"})," или переключатель Storybook «Reduced motion»): тексты не двигаются, в строке старый плавно гаснет, новый проявляется за 160 мс; иконка без поворота, кнопка без сжатия."]}),`
`]}),`
`,e.jsx(r,{of:x}),`
`,e.jsx(j,{prefix:"--field-where-"}),`
`,e.jsxs(n.p,{children:["Пары строк сверху и снизу: ",e.jsx(n.code,{children:"Select"})," получает ",e.jsx(n.code,{children:'position="top"'})," и ",e.jsx(n.code,{children:'position="bottom"'}),", а карточка задаёт ",e.jsx(n.code,{children:"--select-group-radius"})," (20) и высоту строки 56. Standalone Select без ",e.jsx(n.code,{children:"position"})," не меняется."]}),`
`,e.jsx(m,{css:u}),`
`,e.jsx(n.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Что"}),e.jsx(n.th,{children:"Решение"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Радиус карточки"}),e.jsx(n.td,{children:"20 (токены 16 и 24)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Правый отступ линии"}),e.jsx(n.td,{children:"76 и позиция кнопки y = 39 (центр на линии: 56 + 1 − 18)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Высота строки"}),e.jsx(n.td,{children:"в Figma экземпляр Select растянут до 56, а Container 52 прижат к верху; в коде так же: кнопка 56, содержимое в верхних 52"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Цвет кнопки"}),e.jsxs(n.td,{children:["в Figma привязан ",e.jsx(n.code,{children:"checkbox/bg/selected"}),", значение то же, что у ",e.jsx(n.code,{children:"control/bg/accent"}),"; в коде ",e.jsx(n.code,{children:"control/bg/accent"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Кнопка"}),e.jsx(n.td,{children:"называется button_counter, но это не кнопка Counter"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Шрифт подписи и пустой строки"}),e.jsx(n.td,{children:"в Figma 2097:2098 записаны как Inter, в коде IM-12 R и IM-16 M (Inter Mbank)"})]})]})]}),`
`,e.jsx(n.h2,{id:"доступность",children:"Доступность"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Группа ",e.jsx(n.code,{children:'role="group"'})," с именем «Откуда и куда». Заполненная строка читается как «Откуда Бишкек, кнопка», пустая как «Откуда, кнопка»."]}),`
`,e.jsx(n.li,{children:"Кнопка обмена называется «Поменять местами», зона нажатия 44 × 44."}),`
`,e.jsx(n.li,{children:"Tab идёт по строкам и кнопке, Пробел и Enter нажимают."}),`
`]})]})}function oe(o={}){const{wrapper:n}={...s(),...o.components};return n?e.jsx(n,{...o,children:e.jsx(t,{...o})}):t(o)}export{oe as default};
