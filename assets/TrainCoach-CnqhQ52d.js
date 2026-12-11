import{j as e}from"./iframe-YIJmw91d.js";import{u as r,M as c,C as t,a as h}from"./blocks-C3vuk6uI.js";import{S as l,P as i}from"./TrainCoach.stories-lTIyHYRc.js";import{a as o}from"./Status-s_sBFZJ_.js";import{U as a}from"./DocTables-Ca34jma5.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./Caption-C2s5GTuV.js";import"./figma-BZstJmpc.js";import"./TrainCoach-Cn3oDyV9.js";import"./cx-2dOUpm6k.js";import"./tokens-DZspXd9J.js";const x=`/*
 * TrainCoach (Figma train_coach_cgi 2014:572). A CGI image, 1200 × 679 (3× of the 400 × 226 frame). object-fit contain
 * keeps the Figma fill ratio; the parent sets the box and clips the overflow. No colour tokens: the colours are in the render.
 */
.root {
  display: block;
  width: 100%;
  height: 100%;
  max-width: none;
  object-fit: contain;
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}
`;function d(s){const n={a:"a",code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...r(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{of:l}),`
`,e.jsx(n.h1,{id:"traincoach",children:"TrainCoach"}),`
`,e.jsx(n.p,{children:"CGI-иллюстрация вагона КТЖ сбоку: по классу (VIP, Люкс, Стандарт) и по рендеру (Глянец, Мат). Вагон стоит в плашке класса и обрезается по её краю. VIP-купе использует VIP."}),`
`,e.jsx(o,{value:"new",since:"9 дек 2026",children:"Новый компонент ЖД, в «Выходные» ещё не используется."}),`
`,e.jsxs(n.p,{children:["Figma: ",e.jsx(n.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2014-572",rel:"nofollow",children:"train_coach_cgi 2014:572"})," (Глянец по классам). Рендер Мат — image-заливки в showcase ",e.jsx(n.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2081-561",rel:"nofollow",children:"2081:561"}),"."]}),`
`,e.jsx(t,{of:i}),`
`,e.jsx(h,{of:i}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Где в дизайне."})," DS, раздел «ЖД» 2096:8: сам вагон ",e.jsx(n.code,{children:"train_coach_cgi"})," 2014:572 (Глянец). Его вкладывают в плашку класса ",e.jsx(n.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2024-569",rel:"nofollow",children:"train_class_card_coach_right 2024:569"})," (экземпляры 2024:572, 2024:668, 2024:700) и в плитку класса ",e.jsx(n.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2017-833",rel:"nofollow",children:"train_class_card_coach 2017:833"}),". В коде вагон стоит в ",e.jsx(n.code,{children:"TrainClassCardCoach"})," (результаты поиска, выбор вагона) и в ",e.jsx(n.code,{children:"TrainClassTile"})," (шапка результатов с плитками классов)."]}),`
`,e.jsx(n.h2,{id:"использование",children:"Использование"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { TrainCoach } from '@mtravel/ui';

<div style={{ width: 81.4, height: 46, overflow: 'hidden' }}>
  <TrainCoach coachClass="lux" render="gloss" />
</div>
`})}),`
`,e.jsxs(n.p,{children:["Картинка заполняет родителя с ",e.jsx(n.code,{children:"object-fit: contain"}),". Размер и обрезку задаёт родитель. ",e.jsx(n.code,{children:"ref"})," и остальные атрибуты уходят на ",e.jsx(n.code,{children:"<img>"}),"."]}),`
`,e.jsx(n.h2,{id:"состояния",children:"Состояния"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Свойство"}),e.jsx(n.th,{children:"Значения"}),e.jsx(n.th,{children:"Что меняется"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"coachClass"})}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"vip"}),", ",e.jsx(n.code,{children:"lux"}),", ",e.jsx(n.code,{children:"standard"})]}),e.jsxs(n.td,{children:["картинка вагона (VIP-купе — ",e.jsx(n.code,{children:"vip"}),")"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"render"})}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"gloss"})," (по умолчанию), ",e.jsx(n.code,{children:"matte"})]}),e.jsx(n.td,{children:"Глянец или Мат"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"alt"})}),e.jsx(n.td,{children:"не задан / текст"}),e.jsxs(n.td,{children:["без ",e.jsx(n.code,{children:"alt"})," вагон декоративный (",e.jsx(n.code,{children:'alt=""'}),")"]})]})]})]}),`
`,e.jsx(n.h2,{id:"ассеты",children:"Ассеты"}),`
`,e.jsxs(n.p,{children:["Файлы в ",e.jsx(n.code,{children:"assets/"})," в WebP, 1200 × 679 (3× от кадра 400 × 226), около 30 КБ каждый. Глянец взят из ",e.jsx(n.code,{children:"docs/zhd/illustrations/coaches/cgi/*_side@3x.png"})," (побайтно совпадает с Figma), Мат из image-заливок Figma 2081:561."]}),`
`,e.jsx(n.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Что"}),e.jsx(n.th,{children:"В Figma"}),e.jsx(n.th,{children:"В компоненте"}),e.jsx(n.th,{children:"Комментарий"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Вагон VIP-купе в белой плитке"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"train_coach_cgi"})," Стандарт (файл ",e.jsx(n.code,{children:"c7dac"}),")"]}),e.jsx(n.td,{children:"VIP (как в доке: VIP-купе использует VIP)"}),e.jsx(n.td,{children:"Вопрос дизайну: какой вагон верный"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Рендер Мат"}),e.jsxs(n.td,{children:["Только image-заливки в показе 2081:561, свойства «Рендер» у ",e.jsx(n.code,{children:"train_coach_cgi"})," нет"]}),e.jsxs(n.td,{children:["Проп ",e.jsx(n.code,{children:'render="matte"'}),", по умолчанию Глянец"]}),e.jsx(n.td,{children:"Свойство в Figma не добавлено"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Размер вагона"}),e.jsx(n.td,{children:"Коробка 81,4 × 46 задана родителем в экземплярах"}),e.jsx(n.td,{children:"Картинка заполняет родителя, размер не зашит"}),e.jsxs(n.td,{children:["Размер без токена, задаётся в ",e.jsx(n.code,{children:"TrainClassCardCoach"})," и ",e.jsx(n.code,{children:"TrainClassTile"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Обрезка краем"}),e.jsx(n.td,{children:"Вагон срезан краем плашки"}),e.jsxs(n.td,{children:["Обрезку делает родитель (",e.jsx(n.code,{children:"overflow: hidden"}),")"]}),e.jsx(n.td,{children:"Компонент сам не обрезает"})]})]})]}),`
`,e.jsx(n.h2,{id:"motion",children:"Motion"}),`
`,e.jsx(n.p,{children:"Нет. Картинка статична."}),`
`,e.jsx(n.h2,{id:"доступность",children:"Доступность"}),`
`,e.jsxs(n.p,{children:["Вагон декоративный: класс и число мест читаются в карточке рядом. Скринридер не получает картинку. Если вагон единственный носитель класса, передай ",e.jsx(n.code,{children:"alt"}),", например «Вагон Люкс»."]}),`
`,e.jsx(a,{css:x})]})}function V(s={}){const{wrapper:n}={...r(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(d,{...s})}):d(s)}export{V as default};
