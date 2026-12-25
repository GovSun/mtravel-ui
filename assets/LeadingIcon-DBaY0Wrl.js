import{j as n}from"./iframe-BiVDFZre.js";import{u as o,M as c,C as d,a as t}from"./blocks-p6ezc4N9.js";import{L as l,P as r,V as a,S as h,a as x,C as p}from"./LeadingIcon.stories-CrUmu1UF.js";import{U as j}from"./DocTables-DMqj4UbZ.js";import{a as m}from"./Status-BCyCXhRA.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DFz2RiPg.js";import"./index-C0t9mlT5.js";import"./Caption-DMdU8AJe.js";import"./Cell-DjO8-LRq.js";import"./cx-2dOUpm6k.js";import"./Pressable-BRknMAou.js";import"./usePress-CXkqgFO7.js";import"./LeadingIcon-C40bQqzV.js";import"./Skeleton-uncZNbV8.js";import"./mergeRefs-GoVoeBEC.js";import"./motion-C-Q-avtg.js";import"./general-Bdi2zxZf.js";import"./Svg-dDsnt85_.js";import"./paths-BjPgyxdS.js";import"./PillButton-p01kAQiV.js";import"./arrows-mmEjhd3m.js";import"./Counter-B6iK_EMS.js";import"./useControllableState-BmBGoby6.js";import"./CounterButton-B9KglA04.js";import"./RollingNumber-B_gbDMRm.js";import"./Toggle-BonYimU7.js";import"./useInstantAfterKey-DAzY06VN.js";import"./Checkbox-DPYkx_iF.js";import"./Radio--30QfJGx.js";import"./CellCenter-CxiVYYZk.js";import"./Divider-BsooL0N8.js";import"./places-B2a5X983.js";import"./time-DvQh_lI6.js";import"./tokens-DZspXd9J.js";const g=`/* Leading icon (Figma 168:18687): 32 → padding 6 / icon 20; 36 (v2) → padding spacing/sm / icon 20; 40 → padding 8 (spacing/sm) / icon 24;
   20 → the icon alone. */
.root {
  --_glyph: 20px;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  padding: 6px; /* no token: Figma 168:18678 — padding 6 is between spacing/xs (4) and spacing/sm (8) */
  color: var(--control-icon-secondary);
}
.root[data-size='36'] {
  width: 36px;
  height: 36px;
  padding: var(--spacing-sm);
}
.root[data-size='40'] {
  --_glyph: 24px;
  width: 40px;
  height: 40px;
  padding: var(--spacing-sm);
}
.root[data-size='20'] {
  width: 20px;
  height: 20px;
  padding: 0;
}
.root[data-background] {
  border-radius: var(--radius-md);
  background-color: var(--color-bg-sunken-subtle);
}
.root[data-skeleton] {
  padding: 0;
}
.glyph {
  display: inline-flex;
  width: var(--_glyph);
  height: var(--_glyph);
}
.glyph > svg {
  width: 100%;
  height: 100%;
}
`;function s(i){const e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...o(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(c,{of:l}),`
`,n.jsx(e.h1,{id:"leading-icon",children:"Leading icon"}),`
`,n.jsxs(m,{value:"changed",since:"22 дек 2026",children:["Добавлен размер 36 (иконка 20, отступ ",n.jsx(e.code,{children:"spacing/sm"}),") — иконка строки Cell (Leading = Icon 36). В проде его ещё нет, там 32. Размеры 20, 32 и 40 не изменились."]}),`
`,n.jsx(e.p,{children:"Иконка слева в строке, на плитке или без. Её берут Cell, Disclosure и SummaryRow, а также Field, Search и Select. Поэтому она экспортируется отдельно."}),`
`,n.jsxs(e.p,{children:["Figma: ",n.jsx(e.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=168-18687",rel:"nofollow",children:"Leading icon 168:18687"}),": Size 20 | 32 | 36 | 40 × Background × Skeleton × Shape, иконка меняется через instance swap. В коде пока нет Shape = Circle."]}),`
`,n.jsx(d,{of:r}),`
`,n.jsx(t,{of:r}),`
`,n.jsx(e.h2,{id:"использование",children:"Использование"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`import { LeadingIcon } from '@mtravel/ui';

<LeadingIcon size={40} background icon={<LocationPinIcon />} />
<LeadingIcon size={32} icon={<SearchIcon />} />
`})}),`
`,n.jsx(e.h2,{id:"варианты",children:"Варианты"}),`
`,n.jsx(d,{of:a}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Figma"}),n.jsx(e.th,{children:"Проп"}),n.jsx(e.th,{children:"Размеры"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Size 32"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"size={32}"})}),n.jsx(e.td,{children:"32 × 32, отступ 6, иконка 20"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Size 36 · v2"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"size={36}"})}),n.jsxs(e.td,{children:["36 × 36, отступ ",n.jsx(e.code,{children:"spacing/sm"}),", иконка 20"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Size 40"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"size={40}"})}),n.jsxs(e.td,{children:["40 × 40, отступ ",n.jsx(e.code,{children:"spacing/sm"}),", иконка 24"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Background"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"background"})}),n.jsxs(e.td,{children:["плитка ",n.jsx(e.code,{children:"bg/sunken-subtle"}),", скругление ",n.jsx(e.code,{children:"radius/md"})]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Skeleton"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"skeleton"})}),n.jsx(e.td,{children:"блок со скруглением 10 (32) или 12 (36, 40)"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Icon"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"icon"})}),n.jsxs(e.td,{children:["любая иконка, рисующая цветом ",n.jsx(e.code,{children:"currentColor"})]})]})]})]}),`
`,n.jsx(e.h3,{id:"размер-36--v2",children:"Размер 36 · v2"}),`
`,n.jsx(e.p,{children:"Для строк Cell: иконка 20 в боксе 36, текст строки начинается с 64, как у флага 36. В проде пока 32."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`<Cell title="Трансфер" icon={<ClockNineIcon />} iconSize={36} />
<LeadingIcon size={36} background icon={<ClockNineIcon />} />
`})}),`
`,n.jsx(d,{of:h}),`
`,n.jsx(e.h2,{id:"цвет-иконки",children:"Цвет иконки"}),`
`,n.jsxs(e.p,{children:["В Figma иконка красится заливкой, поэтому линейные иконки (например, search-alt) пришлось бы держать контурными вручную. В коде цвет ",n.jsx(e.code,{children:"control/icon/secondary"})," задан как ",n.jsx(e.code,{children:"color"})," и берётся через ",n.jsx(e.code,{children:"currentColor"}),": сплошные иконки заливаются, линейные остаются контурными."]}),`
`,n.jsx(d,{of:x}),`
`,n.jsx(e.h2,{id:"кейсы",children:"Кейсы"}),`
`,n.jsx(e.p,{children:"Иконка в строках списка: плитка 40 у «Популярных направлений» и голая 32 в короткой строке."}),`
`,n.jsx(d,{of:p}),`
`,n.jsx(j,{css:g}),`
`,n.jsx(e.h2,{id:"без-токенов-в-ds",children:"Без токенов в DS"}),`
`,n.jsx(e.p,{children:"Отступ 6 у размера 32 (168:18678) и скругление 10 у skeleton (390:605): токенов нет, значения оставлены с комментарием."}),`
`,n.jsx(e.h2,{id:"атрибуты-и-ref",children:"Атрибуты и ref"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"ref"})," и остальные атрибуты (",n.jsx(e.code,{children:"data-*"}),", ",n.jsx(e.code,{children:"id"}),", ",n.jsx(e.code,{children:"aria-*"}),", обработчики) попадают на корневой элемент."]}),`
`,n.jsx(e.h2,{id:"доступность",children:"Доступность"}),`
`,n.jsxs(e.p,{children:["Иконка декоративна (",n.jsx(e.code,{children:"aria-hidden"}),"): смысл несёт текст строки. Если иконка единственный носитель смысла, дайте кнопке или строке ",n.jsx(e.code,{children:"aria-label"}),"."]})]})}function Z(i={}){const{wrapper:e}={...o(),...i.components};return e?n.jsx(e,{...i,children:n.jsx(s,{...i})}):s(i)}export{Z as default};
