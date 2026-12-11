import{j as n}from"./iframe-YIJmw91d.js";import{u as s,M as a,C as r,a as l}from"./blocks-C3vuk6uI.js";import{S as d,P as o,C as c,W as h}from"./Spinner.stories-DlwVXAr5.js";import{M as m,U as p}from"./DocTables-Ca34jma5.js";import{a as x}from"./Status-s_sBFZJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./Spinner-CaPGPlnp.js";import"./cx-2dOUpm6k.js";import"./tokens-DZspXd9J.js";const u=`/*
 * Spinner (Figma 75:8): 3/4 ring with a gradient tail, constant speed.
 * The wrapper (an HTML box, not the <svg>) turns: WebKit and Blink run a transform animation of an HTML element on
 * the compositor, so it does not stutter while JS works. Reduced motion: opacity pulse, no rotation.
 */
.spinner {
  display: inline-block;
  flex: none;
  width: var(--_size, 20px);
  height: var(--_size, 20px);
  line-height: 0;
  color: inherit;
  will-change: transform;
  animation: spin calc(var(--spinner-motion-spin-duration) * var(--motion-scale)) linear infinite;
}
.ring {
  display: block;
  width: 100%;
  height: 100%;
}

@keyframes spin {
  from {
    transform: rotate(0turn);
  }
  to {
    transform: rotate(1turn);
  }
}
@keyframes breathe {
  from {
    opacity: 0.35;
  }
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  :global(:root:not([data-motion='normal'])) .spinner {
    will-change: auto;
    animation: breathe var(--spinner-motion-pulse-duration) var(--motion-ease-in-out) infinite alternate;
  }
}
:global(:root[data-motion='reduce']) .spinner {
  will-change: auto;
  animation: breathe var(--spinner-motion-pulse-duration) var(--motion-ease-in-out) infinite alternate;
}
`;function t(i){const e={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...s(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{of:d}),`
`,n.jsx(e.h1,{id:"spinner",children:"Spinner"}),`
`,n.jsx(x,{value:"new",children:"В «Выходных» не используется."}),`
`,n.jsxs(e.p,{children:["Маленький индикатор «идёт работа» без процентов: кольцо в три четверти с круглыми концами и градиентом, как ",n.jsx(e.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=75-8",rel:"nofollow",children:"Spinner 75:8"}),". Градиент линейный, как в Figma: цвет в полную силу у левого края и 20% у конца на «3 часа», поэтому при вращении по часовой бледный конец идёт хвостом. То же кольцо (",n.jsx(e.code,{children:"SpinnerRing"}),") стоит в ",n.jsx(e.code,{children:'Button loader="spinner"'}),", а ",n.jsx(e.code,{children:"Spinner"})," — самостоятельный компонент: его можно поставить рядом с текстом, например «Сканируем изображение»."]}),`
`,n.jsx(r,{of:o}),`
`,n.jsx(l,{of:o}),`
`,n.jsx(e.h2,{id:"использование",children:"Использование"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`import { Spinner } from '@mtravel/ui';

<div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
  <Spinner size={24} />
  <p>Сканируем изображение</p>
</div>
`})}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"size"})," — сторона в px, по умолчанию 20."]}),`
`,n.jsxs(e.li,{children:["Цвет — ",n.jsx(e.code,{children:"currentColor"}),": красьте родителя. Градиент берёт этот цвет от 100% до 20%. В Figma на тёмном экране сканирования кольцо #DCDCDC без привязки к токену; в коде там ",n.jsx(e.code,{children:"nav/text/inverse/subtitle"})," (белый 90%)."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:"label"})," — подпись для скринридера. Без неё спиннер декоративный (",n.jsx(e.code,{children:"aria-hidden"}),"): ставьте его рядом с текстом, который уже говорит, что происходит. Если текста нет, задайте ",n.jsx(e.code,{children:"label"}),", тогда это ",n.jsx(e.code,{children:'role="status"'}),"."]}),`
`]}),`
`,n.jsx(r,{of:c}),`
`,n.jsx(r,{of:h}),`
`,n.jsx(e.h2,{id:"движение",children:"Движение"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Вращение постоянное, поэтому линейное: один оборот за 800 мс, по часовой. Крутится только ",n.jsx(e.code,{children:"transform"})," обёртки (HTML-элемента, а не ",n.jsx(e.code,{children:"<svg>"}),"), с ",n.jsx(e.code,{children:"will-change: transform"}),": браузер ведёт такую анимацию на композиторе, и она не дёргается, пока основной поток занят (обработка фото, запуск распознавания)."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Reduced motion:"})," кольцо не вращается, оно медленно «дышит» прозрачностью."]}),`
`]}),`
`,n.jsx(m,{prefix:"--spinner-"}),`
`,n.jsx(p,{css:u})]})}function D(i={}){const{wrapper:e}={...s(),...i.components};return e?n.jsx(e,{...i,children:n.jsx(t,{...i})}):t(i)}export{D as default};
