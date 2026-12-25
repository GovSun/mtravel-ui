import{j as r}from"./iframe-duoFvstg.js";import{u as d,M as o,C as s,a as c}from"./blocks-q43S_u8C.js";import{D as h,P as t,S as l,C as x}from"./DocumentCard.stories-Cf2_r1Up.js";import{M as a,U as m}from"./DocTables-DKD5WPhW.js";import{a as j}from"./Status-D-5A3Opb.js";import{c as p}from"./PassengerRow.module-ilJVTfPb.js";import"./preload-helper-Dp1pzeXC.js";import"./index-h-DePUV9.js";import"./index-JJ02Xuhy.js";import"./PassengerRow-DyzzoKOM.js";import"./cx-2dOUpm6k.js";import"./Pressable-BxUG6pmv.js";import"./usePress-CgBVltwx.js";import"./Cell-1pNB1Ehh.js";import"./LeadingIcon-C7JZqK3d.js";import"./Skeleton-CxMB5xIU.js";import"./mergeRefs-oqaxG64l.js";import"./motion-C-Q-avtg.js";import"./general-DvyQ2jZH.js";import"./Svg-B9JEP49M.js";import"./paths-BjPgyxdS.js";import"./PillButton-D14AbChU.js";import"./arrows-NzDDKrTv.js";import"./Counter-BC9Wl-72.js";import"./useControllableState-C8JNA6Ob.js";import"./CounterButton-BQq_7yMJ.js";import"./RollingNumber-CTBs-ADN.js";import"./Toggle-XD09IROk.js";import"./useInstantAfterKey-DLdzewNR.js";import"./Checkbox-BDvG5DuZ.js";import"./Radio-DLI2vGnr.js";import"./CellCenter-CQwztLUl.js";import"./Divider-CtigPCai.js";import"./people-NbI7O3yL.js";import"./Caption-DiDelTod.js";import"./zhd-orders-CXSRyZqZ.js";import"./tokens-DZspXd9J.js";function i(e){const n={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...d(),...e.components};return r.jsxs(r.Fragment,{children:[r.jsx(o,{of:h}),`
`,r.jsx(n.h1,{id:"documentcard",children:"DocumentCard"}),`
`,r.jsx(j,{value:"new",since:"9 дек 2026",children:"Карточка пассажира с документом (DS document_card, страница «Cards»). Это заполненная строка PassengerRow с шевроном или тремя точками. ЖД её не использует: имена пассажиров в ЖД не вводятся (docs/zhd/10). Используется в Авиа."}),`
`,r.jsx(n.p,{children:"Карточка документа пассажира: плитка, имя, дата рождения, документ с номером. Справа шеврон (открыть данные) или три точки (меню «Редактировать» / «Удалить»). Дизайн: DS document_card 2097:2901."}),`
`,r.jsx(s,{of:t}),`
`,r.jsx(c,{of:t}),`
`,r.jsx(n.h2,{id:"использование",children:"Использование"}),`
`,r.jsx(n.pre,{children:r.jsx(n.code,{className:"language-tsx",children:`import { DocumentCard } from '@mtravel/ui';

<DocumentCard name="IVANOV IVAN" birthDate="15 мар 1990" document="id" documentNumber="ID0000001" onPress={openData} />
<DocumentCard name="IVANOV PETR" birthDate="3 апр 2018" document="certificate" documentNumber="II‑КБ №000001" trailing="dots" onTrailingPress={openMenu} />
`})}),`
`,r.jsx(n.h2,{id:"состояния",children:"Состояния"}),`
`,r.jsx(s,{of:l}),`
`,r.jsxs(n.table,{children:[r.jsx(n.thead,{children:r.jsxs(n.tr,{children:[r.jsx(n.th,{children:"Figma Trailing"}),r.jsx(n.th,{children:r.jsx(n.code,{children:"trailing"})}),r.jsx(n.th,{children:"Справа"}),r.jsx(n.th,{children:"Что открывает"})]})}),r.jsxs(n.tbody,{children:[r.jsxs(n.tr,{children:[r.jsx(n.td,{children:"Chevron"}),r.jsx(n.td,{children:r.jsx(n.code,{children:"chevron"})}),r.jsx(n.td,{children:"шеврон 16 px в коробке 32 px"}),r.jsx(n.td,{children:"данные пассажира (вся карточка)"})]}),r.jsxs(n.tr,{children:[r.jsx(n.td,{children:"Dots"}),r.jsx(n.td,{children:r.jsx(n.code,{children:"dots"})}),r.jsx(n.td,{children:"три точки в коробке 48 px"}),r.jsxs(n.td,{children:["меню «Редактировать» / «Удалить» (",r.jsx(n.code,{children:"onTrailingPress"}),")"]})]})]})]}),`
`,r.jsx(n.p,{children:"Document: ID-паспорт, Заграничный паспорт, Свидетельство о рождении. Свидетельство выводит номер второй строкой; длинная строка документа переносится и карточка растёт."}),`
`,r.jsx(n.h2,{id:"из-чего-собрано",children:"Из чего собрано"}),`
`,r.jsxs(n.p,{children:["Это ",r.jsx(n.code,{children:"PassengerRow"})," в состоянии «Заполнен» с другим правым элементом. Плитка, текст, отступы, цвета и нажатие общие с PassengerRow, отдельной реализации нет."]}),`
`,r.jsx(a,{prefix:"--passenger-row-"}),`
`,r.jsx(n.h2,{id:"кейсы",children:"Кейсы"}),`
`,r.jsxs(n.p,{children:["Где в дизайне: набор ",r.jsx(n.code,{children:"document_card"})," 2097:2901 (страница «Cards» 440:4277), вариант Близкий круг в Авиа."]}),`
`,r.jsx(s,{of:x}),`
`,r.jsx(n.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,r.jsxs(n.table,{children:[r.jsx(n.thead,{children:r.jsxs(n.tr,{children:[r.jsx(n.th,{children:"Что"}),r.jsx(n.th,{children:"В Figma"}),r.jsx(n.th,{children:"В коде"})]})}),r.jsxs(n.tbody,{children:[r.jsxs(n.tr,{children:[r.jsx(n.td,{children:"Карандаш"}),r.jsx(n.td,{children:"в наборе Chevron"}),r.jsxs(n.td,{children:["карандаш у заполненного пассажира в PassengerRow; у DocumentCard только шеврон или точки. ",r.jsx(n.strong,{children:"Вопрос:"})," нужен ли третий вариант Trailing"]})]}),r.jsxs(n.tr,{children:[r.jsx(n.td,{children:"Правый отступ свидетельства"}),r.jsx(n.td,{children:"12 в сгенерированном коде, 8 у других"}),r.jsx(n.td,{children:"8 (не проверено на PNG)"})]}),r.jsxs(n.tr,{children:[r.jsx(n.td,{children:"Радиус 20"}),r.jsx(n.td,{children:"токена нет"}),r.jsxs(n.td,{children:[r.jsx(n.code,{children:"--_radius"})," в PassengerRow, решение 16 или 24"]})]})]})]}),`
`,r.jsx(m,{css:p}),`
`,r.jsx(n.h2,{id:"доступность",children:"Доступность"}),`
`,r.jsxs(n.ul,{children:[`
`,r.jsxs(n.li,{children:["Вся карточка — кнопка (",r.jsx(n.code,{children:"onPress"}),"), справа отдельная кнопка с именем «Ещё: …» или «Открыть: …», цель 44 px."]}),`
`]})]})}function $(e={}){const{wrapper:n}={...d(),...e.components};return n?r.jsx(n,{...e,children:r.jsx(i,{...e})}):i(e)}export{$ as default};
