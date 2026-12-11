import{j as e}from"./iframe-YIJmw91d.js";import{u as i,M as l,C as s,a as o}from"./blocks-C3vuk6uI.js";import{G as c,P as d,S as a,C as h}from"./GenderSelect.stories-BUpBCXoT.js";import{M as x,U as j}from"./DocTables-Ca34jma5.js";import{a as m}from"./Status-s_sBFZJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./cx-2dOUpm6k.js";import"./usePress-D7v9pq5_.js";import"./useControllableState-C5VqL1f7.js";import"./people-C7XPdD_A.js";import"./Svg-D60_yklm.js";import"./Caption-C2s5GTuV.js";import"./tokens-DZspXd9J.js";const p=`/*
 * GenderSelect (Figma gender_select 2097:2129): track 132 × 52, control/bg/default, outer radius 16 (no token: radius/lg is 16,
 * the value is drawn as 16 by the DS node), each half 66 wide. Selected half: 1.5 px control/border/accent drawn inside.
 * Labels IM-16 SB, icons 20 always shown, gap 6 between icon and letter.
 */
.root {
  --_radius: var(--radius-lg);
  --_gap: 6px; /* no token: gap 6 between the icon and the letter (Figma gender_select) */
  --_track: 132px; /* Figma set width, no token */
  --_height: 52px; /* Figma: the height of the form fields, no token (SegmentControl is 36 / 44) */
  --_frame: 1.5px; /* Figma selected stroke, no token */
  --_press-in: calc(var(--gender-select-motion-press-in-duration) * var(--motion-scale));
  --_press-out: calc(var(--gender-select-motion-press-out-duration) * var(--motion-scale));
  --_state: calc(var(--gender-select-motion-state-duration) * var(--motion-scale));

  display: grid;
  grid-template-columns: 1fr 1fr;
  box-sizing: border-box;
  width: var(--_track);
  max-width: 100%;
  height: var(--_height);
  border-radius: var(--_radius);
  background: var(--control-bg-default);
  /* Figma: inner-shadow/hairline sits on the whole component (132 × 52), not on each half */
  box-shadow: var(--inner-shadow-hairline);
  overflow: hidden;
}

.half {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--_gap);
  min-width: 44px; /* 44 px target */
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--control-text-default);
  font: var(--font-im-16-sb);
  letter-spacing: var(--tracking-im-16-sb);
  line-height: round(1.2em, 1px);
  font-family: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  transition:
    box-shadow var(--_state) var(--gender-select-motion-state-easing),
    transform var(--_press-out) var(--gender-select-motion-press-easing),
    opacity var(--_press-out) var(--gender-select-motion-press-easing);
}
/* outer corners 16; the inner corners of the two halves meet square (the DS inner layer radii are checked on the PNG) */
.half:first-child {
  border-radius: var(--_radius) 0 0 var(--_radius);
}
.half:last-child {
  border-radius: 0 var(--_radius) var(--_radius) 0;
}
/*
 * No drop shadow on the halves. In Figma shadow/raised hangs on the fill-less «Layout» layer of the left half (left over from
 * segment_control_tab) and draws nothing; as a box-shadow it cast a grey band onto the right half (10 Dec 2026).
 */
.half {
  box-shadow: inset 0 0 0 0 transparent;
}
.half[data-checked] {
  box-shadow: inset 0 0 0 var(--_frame) var(--control-border-accent);
}
.half[data-pressed] {
  transform: scale(var(--gender-select-motion-press-scale));
  transition-duration: var(--_state), var(--_press-in);
}
.half:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: -2px;
}

.glyph {
  display: flex;
  flex: none;
  color: var(--control-icon-secondary);
}
.letter {
  flex: none;
}

/* reduced motion: no squeeze; the half fades a little instead (the frame still changes) */
:global(:root:not([data-motion='normal'])) .half[data-pressed] {
  transform: none;
  opacity: var(--gender-select-motion-press-reduced-opacity);
}
:global(:root[data-motion='reduce']) .half[data-pressed] {
  transform: none;
  opacity: var(--gender-select-motion-press-reduced-opacity);
}
@media (prefers-reduced-motion: reduce) {
  :global(:root:not([data-motion='normal'])) .half[data-pressed] {
    transform: none;
    opacity: var(--gender-select-motion-press-reduced-opacity);
  }
}
`;function t(r){const n={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:c}),`
`,e.jsx(n.h1,{id:"genderselect",children:"GenderSelect"}),`
`,e.jsx(m,{value:"new",since:"9 дек 2026",children:"Выбор пола пассажира: два полуполя М и Ж, 52 px. Не SegmentControl: выбранное отмечено рамкой 1.5 px, а не белым бегунком, и значок виден всегда. Не в проде, нужен для Авиа."}),`
`,e.jsx(n.p,{children:"Выбор пола пассажира (Figma gender_select 2097:2129): две половины «М» и «Ж» с иконками, высота 52, ширина 132. Ставится рядом с полем даты рождения (поле тянется, выбор 132, зазор 8)."}),`
`,e.jsx(s,{of:d}),`
`,e.jsx(o,{of:d}),`
`,e.jsx(n.h2,{id:"использование",children:"Использование"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { GenderSelect } from '@mtravel/ui';

<GenderSelect value={gender} onValueChange={setGender} label="Пол пассажира" />
// без выбора: value={null}
`})}),`
`,e.jsx(n.h2,{id:"состояния",children:"Состояния"}),`
`,e.jsx(s,{of:a}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Figma Пол"}),e.jsx(n.th,{children:e.jsx(n.code,{children:"value"})}),e.jsx(n.th,{children:"Что видно"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Мужской"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"male"})}),e.jsxs(n.td,{children:["левая половина с рамкой 1.5 px ",e.jsx(n.code,{children:"control/border/accent"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Женский"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"female"})}),e.jsx(n.td,{children:"правая половина с рамкой"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Не выбран"}),e.jsx(n.td,{children:e.jsx(n.code,{children:"null"})}),e.jsx(n.td,{children:"ни одной рамки"})]})]})]}),`
`,e.jsx(n.p,{children:"Нажатие: половина сжимается до 0.98 при касании. Клавиши стрелок двигают выбор и фокус."}),`
`,e.jsx(n.h2,{id:"сравнение-с-segmentcontrol",children:"Сравнение с SegmentControl"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Свойство"}),e.jsx(n.th,{children:"GenderSelect (Figma)"}),e.jsx(n.th,{children:"SegmentControl md / lg"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Высота"}),e.jsx(n.td,{children:"52"}),e.jsx(n.td,{children:"36 / 44"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Текст"}),e.jsx(n.td,{children:"IM-16 SB"}),e.jsx(n.td,{children:"IM-14 B"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Выбранный"}),e.jsxs(n.td,{children:["рамка 1.5 px ",e.jsx(n.code,{children:"control/border/accent"})]}),e.jsx(n.td,{children:"белый бегунок с тенью"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Значок"}),e.jsx(n.td,{children:"всегда, 20 px"}),e.jsx(n.td,{children:"необязательный, 16 px"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Зазор между половинами"}),e.jsx(n.td,{children:"0"}),e.jsx(n.td,{children:"2"})]})]})]}),`
`,e.jsx(n.p,{children:"Вывод: это отдельный компонент. Вариант SegmentControl с таким видом изменил бы его для всех экранов."}),`
`,e.jsx(n.h2,{id:"анимация",children:"Анимация"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Нажатие:"})," половина сжимается до 0.98 и возвращается за 240 мс; ввод через ",e.jsx(n.code,{children:"usePress"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Выбор:"})," рамка появляется за 160 мс, без движения."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Reduced motion:"})," сжатия нет, половина бледнеет до 0.85."]}),`
`]}),`
`,e.jsx(x,{prefix:"--gender-select-"}),`
`,e.jsx(n.h2,{id:"кейсы",children:"Кейсы"}),`
`,e.jsxs(n.p,{children:["Где в дизайне: набор ",e.jsx(n.code,{children:"gender_select"})," 2097:2129 (секция «Пассажиры» 2111:3416 на странице ЖД 2096:8). В ЖД не используется; Авиа, 18 экземпляров."]}),`
`,e.jsx(s,{of:h}),`
`,e.jsx(n.h2,{id:"props",children:"Props"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Prop"}),e.jsx(n.th,{children:"Что делает"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"value"}),", ",e.jsx(n.code,{children:"defaultValue"})]}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"male"}),", ",e.jsx(n.code,{children:"female"}),", ",e.jsx(n.code,{children:"null"})," = Не выбран"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"onValueChange"})}),e.jsx(n.td,{children:"новый пол при нажатии или стрелке"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"label"})}),e.jsx(n.td,{children:"имя группы для скринридера, по умолчанию «Пол»"})]})]})]}),`
`,e.jsx(n.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Что"}),e.jsx(n.th,{children:"В Figma"}),e.jsx(n.th,{children:"В коде"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Внешний радиус"}),e.jsx(n.td,{children:"16"}),e.jsxs(n.td,{children:["16 (",e.jsx(n.code,{children:"--_radius"}),", токена с этим значением не привязано)"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Внутренние радиусы половин"}),e.jsx(n.td,{children:"14 и 8 в слоях тени"}),e.jsx(n.td,{children:"0 внутри (стыкуются ровно), проверить по PNG"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Подписи"}),e.jsx(n.td,{children:"«М» / «Ж» в описании, полные слова в наборе"}),e.jsx(n.td,{children:"буквы видны, полные слова — имя кнопки для скринридера"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Зазор до поля даты"}),e.jsx(n.td,{children:"8 (описание), 6 в базе"}),e.jsx(n.td,{children:"не строится здесь; зазор задаёт экран"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Ширина"}),e.jsx(n.td,{children:"132"}),e.jsxs(n.td,{children:["132 по умолчанию, ",e.jsx(n.code,{children:"max-width: 100%"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Тень полуполей"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"shadow/raised"})," на прозрачном слое «Layout» левой половины (остаток от segment_control_tab), на макете не видна; ",e.jsx(n.code,{children:"inner-shadow/hairline"})," на всём компоненте"]}),e.jsxs(n.td,{children:["тени у половин нет; ",e.jsx(n.code,{children:"inner-shadow/hairline"})," по контуру всего блока"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Радиус 16"}),e.jsx(n.td,{children:"нет именованного токена у узла"}),e.jsx(n.td,{children:"приватная переменная, как у карточек"})]})]})]}),`
`,e.jsx(j,{css:p}),`
`,e.jsx(n.h2,{id:"доступность",children:"Доступность"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Группа ",e.jsx(n.code,{children:"radiogroup"})," с именем (",e.jsx(n.code,{children:"label"}),"), каждая половина ",e.jsx(n.code,{children:"radio"})," с ",e.jsx(n.code,{children:"aria-checked"}),"."]}),`
`,e.jsx(n.li,{children:"Одна половина в порядке табуляции (выбранная, или первая без выбора); стрелки переходят между ними."}),`
`,e.jsx(n.li,{children:"Размер касания: половина 66 × 52."}),`
`,e.jsxs(n.li,{children:["Фокус: рамка ",e.jsx(n.code,{children:"border/focus"}),"."]}),`
`]})]})}function D(r={}){const{wrapper:n}={...i(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(t,{...r})}):t(r)}export{D as default};
